
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,96270597,m=>{
"use strict";
const {jsx,jsxs}=m.i(43476),{useState,useEffect,useRef}=m.i(71645),{postHref}=m.i(31655);
const labels=post=>[...new Set(post.tags)];
const path=post=>post.href??postHref(post)+'/';
const terms=word=>word.trim().normalize().toLowerCase();
const chip=tag=>jsxs("span",{title:tag,children:["#",tag]},tag);
function tags(post){
 const names=labels(post),extra=names.slice(2);
 return jsxs("div",{className:"r4-tag-list",children:[...names.slice(0,2).map(chip),...(extra.length?[jsxs("details",{children:[
  jsx("summary",{"aria-label":"其他 "+extra.length+" 個標籤",children:"+"+extra.length}),
  jsx("div",{className:"r4-tag-tail",children:extra.map(chip)})
 ]},"more")]:[])]});
}
function PostList({posts,showIndex=false,lockedTag,hideTagFilter=false}){
 const [query,setQuery]=useState(""),[tag,setTag]=useState(lockedTag??"");
 const restore=useRef(null);
 useEffect(()=>{
  function load(){
   const state=history.state?.npcmikeList;
   if(!state||state.path!==location.pathname)return;
   restore.current=state;
   setQuery(state.query);setTag(lockedTag??state.tag);
  }
  load();
  function resume(event){if(event.persisted)load()}
  addEventListener('pageshow',resume);
  return ()=>removeEventListener('pageshow',resume);
 },[lockedTag]);
 useEffect(()=>{
  const state=restore.current;
  if(!state||state.query!==query||(lockedTag??state.tag)!==tag)return;
  restore.current=null;
  const frame=requestAnimationFrame(()=>{
   [...document.querySelectorAll('.notes .post-link')].find(link=>link.getAttribute('href')===state.link)?.focus({preventScroll:true});
   scrollTo(0,state.y);
  });
  return ()=>cancelAnimationFrame(frame);
 },[query,tag,lockedTag]);
 function remember(event){
  if(event.button||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
  history.replaceState({...history.state,npcmikeList:{path:location.pathname,query,tag,y:scrollY,link:event.currentTarget.getAttribute('href')}},"");
 }
 const options=[...new Set(posts.flatMap(labels))];
 const matches=posts.filter(post=>(!tag||post.tags.includes(tag))&&terms([post.title,post.description,...post.tags].join(" ")).includes(terms(query)));
 return jsxs("section",{className:"notes","aria-labelledby":"notes-title",children:[
  jsxs("div",{className:"section-heading",children:[jsx("h2",{id:"notes-title",children:lockedTag?"#"+lockedTag:"全部文章"}),jsx("span",{children:String(matches.length).padStart(2,"0")+" ENTRIES"})]}),
  jsxs("div",{className:"article-tools",children:[
   jsxs("label",{children:["搜尋文章",jsx("input",{type:"search",value:query,onChange:event=>setQuery(event.target.value),placeholder:"輸入標題、摘要或標籤"})]}),
   hideTagFilter?null:jsxs("label",{children:["分類",jsxs("select",{value:tag,onChange:event=>setTag(event.target.value),children:[jsx("option",{value:"",children:"全部文章"}),...options.map(name=>jsx("option",{value:name,children:name},name))]})]})
  ]}),
  jsxs("p",{className:"sr-only",role:"status",children:["找到 ",matches.length," 篇文章"]}),
  showIndex?jsxs("aside",{className:"notes-index","aria-label":"文章索引",children:[jsx("p",{className:"notes-index__title",children:"INDEX"}),jsx("ul",{children:posts.map(post=>jsxs("li",{children:[jsx("span",{children:post.date.replaceAll("-",".")})," ",post.title]},post.slug))})]}):null,
  matches.length?jsx("ol",{className:"post-list",children:matches.map(post=>jsxs("li",{children:[
    jsx("a",{className:"post-link",href:path(post),onClick:remember,children:jsxs("div",{className:"post-copy",children:[
     jsx("time",{dateTime:post.date,children:post.date.replaceAll("-",".")}),jsx("h3",{children:post.title}),jsx("p",{children:post.description})
    ]})}),tags(post)
   ]},post.slug))}):jsx("p",{className:"empty-state",children:"沒有符合的筆記，試試其他關鍵字或分類。"})
 ]});
}
m.s(["PostList",0,PostList]);
}]);
