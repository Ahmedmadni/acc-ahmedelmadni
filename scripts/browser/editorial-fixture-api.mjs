// Read-only local PostgREST-shaped fixture. Exact article rows come from the
// disposable review database after the isolated publish simulation.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const source=JSON.parse(readFileSync(process.env.EDITORIAL_FIXTURE_JSON,"utf8"));
assert.ok(source.articles.every(a=>a.status==="published"));
const tables={kb_articles:source.articles,kb_categories:source.categories,kb_internal_links:[]};
const send=(res,status,data)=>{res.writeHead(status,{"content-type":"application/json","access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"GET,POST,OPTIONS","access-control-expose-headers":"content-range","content-range":"0-0/*"});res.end(JSON.stringify(data));};
const server=createServer((req,res)=>{
 const url=new URL(req.url,"http://127.0.0.1:54321");
 if(req.method==="OPTIONS")return send(res,204,"");
 if(url.pathname==="/auth/v1/user")return send(res,401,{message:"Local fixture has no session"});
 if(url.pathname==="/rest/v1/rpc/get_article_rating_summary"&&req.method==="POST")return send(res,200,req.headers.accept?.includes("object")?{avg_rating:0,rating_count:0}:[{avg_rating:0,rating_count:0}]);
 if(req.method!=="GET")return send(res,405,{message:"Read-only fixture"});
 const table=url.pathname.split("/").at(-1);
 if(!Object.hasOwn(tables,table))return send(res,200,[]);
 let rows=[...tables[table]];
 for(const [key,val] of url.searchParams){
  if(val.startsWith("eq."))rows=rows.filter(r=>String(r[key])===val.slice(3));
  if(val.startsWith("neq."))rows=rows.filter(r=>String(r[key])!==val.slice(4));
  if(val.startsWith("in.("))rows=rows.filter(r=>val.slice(4,-1).split(",").includes(String(r[key])));
 }
 if(url.searchParams.get("order")==="published_at.desc")rows.sort((a,b)=>String(b.published_at).localeCompare(String(a.published_at)));
 const limit=Number(url.searchParams.get("limit")||rows.length);rows=rows.slice(0,limit);
 if(req.headers.accept?.includes("application/vnd.pgrst.object+json"))return rows.length===1?send(res,200,rows[0]):send(res,406,{code:"PGRST116",message:"Expected one row"});
 return send(res,200,rows);
});
server.listen(54321,"127.0.0.1",()=>console.log("Read-only editorial fixture ready on 127.0.0.1:54321"));
