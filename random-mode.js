/* Les catégories sont sélectionnables : la liste reste visible. */
(()=>{
 const s=document.createElement('style');
 s.textContent=`#p33App .p33cats{display:grid!important}#p33App #p33CatSearch,#p33App #p33CatCount,#p33App button[data-action="allcats"]{display:inline-flex!important}#p33App .p33panel:has(#p33Cats){display:grid!important}`;
 document.head.append(s);
})();
