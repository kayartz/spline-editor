/* ============================================================
   Exp 4 — FL Path Animator clips
   Every card links to one YouTube clip and opens it on YouTube
   (new tab) when clicked. To give each card its own clip later,
   change the `id` per item below.
   ============================================================ */

const YT_ID1 = "CbkXsD0pABw";
const YT_ID2 = "t9e25CZCWlQ";
const YT_ID3 = "kum9_HIacqQ";
const YT_ID4 = "poN77Du22NI";
const YT_ID5 = "xTU1F8fMkBk";
const YT_ID6 = "Ud4QJEKo9Ec";
const YT_ID7 = "IlKu218ZvuI";
const YT_ID8 = "1IP3Yxj8k84";
const YT_ID9 = "s1zq1LfxGQc";
const YT_ID10 = "-38ReNHdaM4";
const YT_ID11 = "Z40tyTwzm_k";
const YT_ID12 = "6GrOcNg1YRo";
const YT_ID13 = "DkSLPa-L7y4";
const YT_ID14 = "iugunY18U_k";
// shared link for all boxes

const videos = [
  { title: "Wan2.2 Spline Editor Stat…",  term: "static shot", id: YT_ID1 },
  { title: "Wan2.2 Spline Editor Pan…",   term: "Pan Left",    id: YT_ID2 },
  { title: "Wan2.2 Spline Editor Pan…",   term: "Pan Right",   id: YT_ID3 },
  { title: "Wan2.2 Spline Editor Zoo…",   term: "zoom in",     id: YT_ID4 },

  { title: "Wan2.2 Spline Editor Zoo…",   term: "zoom out",    id: YT_ID5 },
  { title: "02 Wan2.2 Spline Editor T…",  term: "Tilt Up",     id: YT_ID6 },
  { title: "Wan2.2 Spline Editor Tilt…",  term: "Tilt Down",   id: YT_ID7 },
  { title: "Wan2.2 Spline Editor Han…",   term: "Handheld",    id: YT_ID8 },

  { title: "Wan2.2 Spline Editor Doll…",  term: "Dolly In",    id: YT_ID9 },
  { title: "Wan2.2 Spline Editor Doll…",  term: "Dolly Out",   id: YT_ID10 },
  { title: "Wan2.2 Spline Editor Doll…",  term: "Dolly Left",  id: YT_ID11 },
  { title: "Wan2.2 Spline Editor Doll…",  term: "Dolly Right", id: YT_ID12 },
  
    { title: "Wan2.2 Spline Editor FPV…",  term: "FPV Drone",    id: YT_ID13 },
  { title: "Wan2.2 Spline Editor Snor…",  term: "Snorricam",   id: YT_ID14 },

];

const grid = document.getElementById("grid");

videos.forEach((v) => {
  const card = document.createElement("article");
  card.className = "vcard";

  const watchUrl = `https://www.youtube.com/watch?v=${v.id}`;
  const thumbUrl = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;

  card.innerHTML = `
    <a class="vthumb" href="${watchUrl}" target="_blank" rel="noopener"
       style="background-image:url('${thumbUrl}');background-size:cover;background-position:center;"
       aria-label="Open on YouTube: Wan 2.2 ATI — ${v.term}">
      <div class="vbar">
        <span class="vavatar">k</span>
        <span class="vtitle">${v.title}</span>
      </div>
      <span class="vchannel">kayAI</span>
      <span class="vplay" aria-hidden="true"></span>
    </a>
    <p class="vcap">
      Wan 2.2 with ATI (Spline Editor)<br>
      <span class="redhint">(with camera movement term</span>
      "<span class="term">${v.term}</span>" in prompt )
    </p>
  `;

  grid.appendChild(card);
});
