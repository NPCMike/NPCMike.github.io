
function bindListReturn(){
 if(!document.referrer || history.length < 2)return;
 const source=new URL(document.referrer);
 if(source.origin!==location.origin || !/^\/posts\/?$/.test(source.pathname))return;
 const fromList=e=>{
  const link=e.target.closest('.back-link, .reader .back a');
  if(!link || !/^\/posts\/?$/.test(link.pathname) || link.origin!==location.origin || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)return;
  e.preventDefault();e.stopPropagation();history.back();
 };
 document.addEventListener('click',fromList,true);
 return ()=>document.removeEventListener('click',fromList,true);
}

bindListReturn();
