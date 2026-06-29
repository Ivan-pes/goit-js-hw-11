import{a as m,S as d,i}from"./assets/vendor-BGqwtSVv.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function a(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(e){if(e.ep)return;e.ep=!0;const t=a(e);fetch(e.href,t)}})();const g="56499651-8c2b8e57592df7b60c07b8a6a",y="https://pixabay.com/api/";function h(r){const s={key:g,q:r,image_type:"photo",orientation:"horizontal",safesearch:!0};return m.get(y,{params:s}).then(a=>a.data)}const l=document.querySelector(".gallery"),c=document.querySelector(".loader"),b=new d(".gallery a",{captionsData:"alt",captionDelay:250});function L(r){const s=r.map(({webformatURL:a,largeImageURL:o,tags:e,likes:t,views:n,comments:f,downloads:p})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${o}">
          <img
            class="gallery-image"
            src="${a}"
            alt="${e}"
            loading="lazy"
          />
        </a>
        <ul class="info">
          <li class="info-item">
            <span class="info-label">Likes</span>
            <span class="info-value">${t}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Views</span>
            <span class="info-value">${n}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Comments</span>
            <span class="info-value">${f}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Downloads</span>
            <span class="info-value">${p}</span>
          </li>
        </ul>
      </li>`).join("");l.insertAdjacentHTML("beforeend",s),b.refresh()}function S(){l.innerHTML=""}function v(){c.classList.remove("is-hidden")}function q(){c.classList.add("is-hidden")}const u=document.querySelector(".form");u.addEventListener("submit",w);function w(r){r.preventDefault();const s=r.currentTarget.elements["search-text"].value.trim();if(s===""){i.warning({message:"Please enter a search query!",position:"topRight"});return}S(),v(),h(s).then(a=>{if(a.hits.length===0){i.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(a.hits)}).catch(a=>{i.error({message:"Something went wrong. Please try again later!",position:"topRight"}),console.log(a)}).finally(()=>{q(),u.reset()})}
//# sourceMappingURL=index.js.map
