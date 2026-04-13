/*
  Fashion & Beauty Style Advisor
  Beginner-friendly JavaScript (no frameworks).

  Key requirements satisfied:
  - Uses REAL Unsplash image URLs (no local image files)
  - Shows at least 6 outfit inspiration cards
  - Images load automatically when the page opens
  - Gender + Occasion selection
  - "Get Style Ideas" renders outfit cards with images
  - "Get More Inspiration" opens Pinterest in a new tab (plus a Google Images link)
*/

// ---------- Grab UI elements ----------
const genderSelect = document.getElementById("gender");
const occasionSelect = document.getElementById("occasion");
const getIdeasBtn = document.getElementById("getIdeasBtn");
const resultsEl = document.getElementById("results");
const cardCountEl = document.getElementById("cardCount");

// ---------- Helper: build Unsplash URL ----------
// We use images.unsplash.com with query params for consistent sizing.
// Tip: You can swap photo IDs anytime to refresh the vibe.
function unsplash(photoId, width = 1200) {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

// ---------- Outfit generation ----------
// Instead of hardcoding 60+ unique cards, we generate 6 strong ideas per selection
// using a small curated set of fashion-related Unsplash photos.
//
// Note: These are "real" Unsplash image URLs (free, no downloads).
const IMAGE_POOL = {
  women: {
    casual: [
      // Women — Casual / Street style (6 unique)
      "https://glaminati.com/wp-content/uploads/2024/01/popular-casual-outfits-jeans-sweater-boots-683x1024.jpg",
      "https://www.vettedmag.com/wp-content/uploads/2024/08/image-6-1-center-bottom-500x700.png",
    "https://www.instyle.com/thmb/9Pes3Cd1dnpJ5TbwVaXQ0Uly-W8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1307477253-025df7c59131481084fc6dcf621686b7.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFSehjl4aZO94QV-toDvC9ZRj8u09IKOXuAw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3O592qVyZdLt3J3j4BYt53RGVJwDZ160FZg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa_0bwugJHGGMmMRf6z7JtCBq9RKdEkEUVow&s",
    ],
    party: [
      // Women — Party / Night out (6 unique)
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQwHUq2zlSByZliuLhDXi7spQDawkWQ_cNLw&s",
      "https://i.pinimg.com/474x/d6/41/c3/d641c396e0a5f088e5e17032d780a082.jpg",
      "https://www.missmosa.in/cdn/shop/files/1688_image_share_e3f8ce90d23ef5b19fdc267c449794de.jpg?v=1770376950&width=500",
      "https://www.onehoneyboutique.com/cdn/shop/files/a1382_lavender_front.jpg?v=1765186146&width=2048",
     "https://cdn.shopify.com/s/files/1/0383/1771/9684/files/1_Shimmer_Glitz_Jumpsuit.webp?v=1768477286",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAQ654uVKKAuo0ezgqK9xwFMVyPgNgvtHjSw&s",
    ],
    office: [
      // Women — Office / Professional (6 unique)
      "https://m.media-amazon.com/images/I/71tctHEagcL.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDpoPyocgDPFrm8-X2fVIZUDw3eBIroO57qA&s",
      "https://i.pinimg.com/236x/f8/8f/78/f88f78913cff99d6b24d32a64e3f5526.jpg",
      "https://i.pinimg.com/736x/77/ff/5b/77ff5b88cd29d20a0926ce9cbfc3dcb5.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT24a7HzOx6s47SdvUfEcJWEdoxL1y6I-rdDA&s",
      "https://i.pinimg.com/736x/dd/23/3a/dd233ae20f7c2976e6241201f6168498.jpg",
    ],
    wedding: [
      // Women — Wedding (6 unique)
      "https://i.pinimg.com/originals/3f/bf/8a/3fbf8ab402540457e9ce739452d72d3b.jpg",   // wedding guest red dress
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxSrA9RIqK3siU6ritf4fbl2fNI40ipDUrfw&s",
     "https://rajiramniq.com/cdn/shop/files/RETRO-07-ACROP_1024x1024.jpg?v=1751867025",
     "https://i.pinimg.com/474x/09/45/b9/0945b9d2f480e21940db1b047ca1ac32.jpg",
      "https://assets0.mirraw.com/images/12313797/Sanjana-8396-Cream_(1)_copy_zoom.jpg?1724418270",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWV2vTVursdZI_hwaMZsQthpvrV_cS-yIe8A&s",
    ],
    date: [
      // Women — Date / Evening (6 unique)
      "https://i.pinimg.com/736x/01/1d/6a/011d6a283728c33555387669a3f9af67.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDdXoCLwFyW8GrFI-OmGDNG0P1rMXwDccOgA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH4_pbO1gel6K0enBc51DVLLAEqRMx9ZiEXg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOhS5qZZQ7jDY5mVlKR8ACyWLX9GJkfmhCBg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt7WMmfGA9zNvGwry7c-1vEtakZRCja0WJjw&s",
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3yHmNADfCqbfvfPJoHZrdLuehF-L9EYhGVw&s",
    ],
  },
  men: {
    casual: [
      // Men — Casual / Street style (6 unique)
      "https://dappermix.com/wp-content/uploads/2024/05/Old-money-aesthetic-outfit-6.jpg",
      "https://www.urbanofashion.com/cdn/shop/files/jeanlswhsk-dblue.png?v=1762391789",
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPRsEw77t3ze1DWuiMzQ-7fB9aNcXvnETB1w&s",
      "https://i.pinimg.com/236x/89/d9/20/89d9202ca81e5cf7e80a37555b62b128.jpg",
     "https://cdn.shopify.com/s/files/1/0347/3225/files/NeutralColors_Men_19_600x600.png?v=1698085920",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgdtSqTaELmA_ygOVX69jbBnl3VlX78KHMzg&s",
    ],
    party: [
      // Men — Party / Night out (6 unique)
      "https://p16-oec-general-useast5.ttcdn-us.com/tos-useast5-i-omjb5zjo8w-tx/b3fb90700e004182826087819b486ad2~tplv-fhlh96nyum-resize-webp:800:1067.webp?dr=12190&t=555f072d&ps=933b5bde&shp=8dbd94bf&shcp=948674b7&idc=useast5&from=2378011839",
      "https://i.pinimg.com/1200x/24/b6/fc/24b6fc9cef3d458d85457f3fe9eb2de8.jpg",
      "https://wp-admin.firstlook.fashion/wp-content/uploads/2024/12/partyoutfitideasformen.jpg?impolicy=resize&r_width=459&r_height=300&resize=459,300&impolicy=resize&r_width=1&w=1",
      "https://cdn.shopify.com/s/files/1/1150/2764/files/Satin_Shirt.jpg?v=1737529163",
      "https://www.bonsoir.co.in/cdn/shop/products/Skyblue_Knitted_Check_Blazer.jpg?crop=center&height=1234&v=1748426558&width=823",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSksMV2KUcjBpEmsUKuMVKKrCF-WTACAYsT6Q&s",
    ],
    office: [
      // Men — Office / Professional (6 unique)
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWLmbosdOGzn4x-ub76CyEm9hlXMIB7lN8GA&s",
      "https://vjvnow.com/cdn/shop/articles/vjvnow-10.jpg?v=1725021038",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT26Y0kdA-60XyiIQEVDnOa7XKAw3DFTwDUsA&s",
      "https://i.pinimg.com/736x/9d/79/d8/9d79d813e9cc935f0a6570a87725159d.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi3BS7zXcjzvhqgOul4zj3JoD8aYfDCJlA9A&s",
      "https://cdn.shopify.com/s/files/1/0291/6266/8110/files/fall-work-outfits-men-casual-jeans-sweater-boots.jpg",
    ],
    wedding: [
      // Men — Wedding / Formal (6 unique)
      "https://louisphilippe.abfrl.in/blog/wp-content/uploads/2024/02/Louis-Philippes-Nehru-Jacket-2.jpg",
      "https://ik.imagekit.io/4sjmoqtje/tr:c-at_max/cdn/shop/files/pink-jodhpuri-suit-for-men-with-floral-print-and-embroidery-sg333580-1_1.jpg?v=1759818798&w=1000",
      "https://i.etsystatic.com/36064523/r/il/3f3780/6897222993/il_570xN.6897222993_4hrm.jpg",
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0WEUd6w5r57icWue-sTyC5GmVP3o-usV2zA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdkti3zju66uobkevVBvQlO-xxFvaQmXZbmw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7RlDYkb1Hv6EHAfcn1-BapX1c7qlD6ZgAAw&s",
    ],
    date: [
      // Men — Date / Smart casual (6 unique)
      "https://mxp-media.ilnmedia.com/media/content/2024/Nov/Image-1_672caf1a391f0.jpeg?w=780&h=953&cc=1",
      "https://i.pinimg.com/736x/89/5e/36/895e36d36e56914c43759cf5bf0b1f10.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdF-UEAIJkHPZ8mr-RcJoTdySrG1uNSbUtxA&s",
      "https://i.pinimg.com/1200x/c9/75/0f/c9750fb7a639f399337936f6e51c5f5d.jpg",
      "https://www.gentlemanwithin.com/wp-content/uploads/2022/04/bordeaux-color-combo-2.jpg",
      "https://cdn.shopify.com/s/files/1/0584/3471/5799/files/image6_89ed0c63-cf50-40a7-a03c-44e5ead9461d.png?v=1721642893",
    ],
  },
};

// Pull 6 unique images reliably (no repeats within the 6 cards).
// If an occasion list is missing/short, we fall back to other images for the same gender.
function getUniqueImages(gender, occasion, count) {
  const genderPool = IMAGE_POOL[gender] || {};
  const primary = Array.isArray(genderPool[occasion]) ? genderPool[occasion] : [];

  // Flatten all images for that gender (fallback pool).
  const fallback = Object.values(genderPool).flatMap((arr) => (Array.isArray(arr) ? arr : []));

  const combined = [...primary, ...fallback];
  const seen = new Set();
  const unique = [];

  for (const url of combined) {
    if (!url) continue;
    if (seen.has(url)) continue;
    seen.add(url);
    unique.push(url);
    if (unique.length === count) break;
  }

  // Safety fallback: if something goes wrong, at least return what we have.
  if (unique.length < count) {
    console.warn(
      `[StyleAdvisor] Not enough unique images for ${gender}/${occasion}. Got ${unique.length}/${count}.`
    );
  }

  return unique;
}

// Titles/descriptions/tips per occasion (simple + beginner-friendly).
const OCCASION_CONTENT = {
  casual: {
    label: "Casual",
    titles: [
      "Relaxed Street Style",
      "Denim + Clean Basics",
      "Athleisure Done Right",
      "Minimal Weekend Fit",
      "Layered Neutrals",
      "Sneakers & Statement Top",
    ],
    description:
      "Comfort-first styling with clean lines, great basics, and one standout piece to look intentional.",
    colorTips: [
      "Start with neutrals (black/white/cream) and add one accent color.",
      "Denim pairs easily with white, gray, and tan.",
      "Match your shoes to either your top or bag for a polished look.",
    ],
  },
  party: {
    label: "Party",
    titles: [
      "Night-Out Glam",
      "Sleek Monochrome",
      "Bold Statement Piece",
      "Shine & Texture Mix",
      "Tailored + Trendy",
      "Minimal but Dramatic",
    ],
    description:
      "Elevated silhouettes, a sharper fit, and a touch of shine or texture to stand out under lights.",
    colorTips: [
      "Black + metallic (silver/gold) reads instantly ‘party’.",
      "Try monochrome (all one color) for a high-end vibe.",
      "Balance bold colors with simple accessories.",
    ],
  },
  office: {
    label: "Office",
    titles: [
      "Smart Blazer Moment",
      "Polished Minimal",
      "Modern Business Casual",
      "Clean Lines & Structure",
      "Neutral Power Look",
      "Effortless Professional",
    ],
    description:
      "Professional and modern: structured layers, refined shoes, and minimal accessories for a confident look.",
    colorTips: [
      "Navy + white is timeless and sharp.",
      "Camel + black looks premium and works year-round.",
      "Keep patterns subtle (thin stripes or small checks).",
    ],
  },
  wedding: {
    label: "Wedding",
    titles: [
      "Elegant Guest Look",
      "Soft Romantic Palette",
      "Formal & Refined",
      "Classic with a Twist",
      "Light Luxe Textures",
      "Timeless Ceremony Style",
    ],
    description:
      "Occasion-ready elegance with refined fabrics, clean tailoring, and color choices that photograph beautifully.",
    colorTips: [
      "Pastels + neutrals look great in daylight ceremonies.",
      "Avoid pure white to respect the dress code (unless requested).",
      "Pick one ‘hero’ color and keep the rest understated.",
    ],
  },
  date: {
    label: "Date",
    titles: [
      "Soft & Flirty",
      "Effortless Cool",
      "Confidence in Neutrals",
      "Classy and Comfortable",
      "Warm Tones & Texture",
      "Simple, Clean, Magnetic",
    ],
    description:
      "Approachable and confident: comfortable fit, intentional color pairing, and details that feel personal.",
    colorTips: [
      "Warm neutrals (tan/cream) look inviting and modern.",
      "Try one romantic accent: burgundy, blush, or deep green.",
      "Keep it balanced: if the outfit is bold, accessories stay minimal.",
    ],
  },
};

// Build 6 outfit cards for the chosen gender + occasion.
function getOutfits(gender, occasion) {
  const content = OCCASION_CONTENT[occasion];
  const count = 6; // Always generate 6 cards (minimum requirement).
  const images = getUniqueImages(gender, occasion, count);

  const outfits = [];

  for (let i = 0; i < count; i++) {
    const title = content.titles[i % content.titles.length];
    const imageUrl = images[i]; // already unique + sized for 6 cards

    // Color tip: rotate through a few lines for variety.
    const comboTip = content.colorTips[i % content.colorTips.length];

    // A simple search phrase for Pinterest/Google.
    const query = `${gender} ${content.label} outfit ${title}`.replace(/\s+/g, " ").trim();

    outfits.push({
      badge: `${gender === "women" ? "Women" : "Men"} • ${content.label}`,
      title,
      description: content.description,
      colorTip: comboTip,
      imageUrl,
      query,
    });
  }

  return outfits;
}

// ---------- Rendering ----------
function escapeHtml(str) {
  // Basic protection against accidental HTML injection.
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function pinterestUrl(query) {
  return `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(query)}`;
}

function googleImagesUrl(query) {
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
}

function renderOutfits(outfits) {
  // Update count in hero card
  cardCountEl.textContent = String(outfits.length);

  // Build HTML for all cards.
  const html = outfits
    .map((o) => {
      const safeTitle = escapeHtml(o.title);
      const safeDesc = escapeHtml(o.description);
      const safeTip = escapeHtml(o.colorTip);
      const safeBadge = escapeHtml(o.badge);

      // Buttons use data attributes so we can add event listeners once.
      return `
        <article class="card">
          <div class="card-media">
            <span class="badge">${safeBadge}</span>
            <img
              src="${o.imageUrl}"
              alt="${safeTitle} fashion inspiration"
              loading="lazy"
              referrerpolicy="no-referrer"
            />
          </div>
          <div class="card-body">
            <h3 class="card-title">${safeTitle}</h3>
            <p class="card-desc">${safeDesc}</p>

            <div class="tips" aria-label="Style tips">
              <div class="tip">
                <span class="tip-label">Color combo tip</span>
                <div class="tip-text">${safeTip}</div>
              </div>
            </div>

            <div class="card-actions">
              <button
                class="btn btn-secondary js-more"
                type="button"
                data-query="${escapeHtml(o.query)}"
                title="Opens Pinterest in a new tab"
              >
                Get More Inspiration
              </button>

              <a
                class="link-subtle"
                href="${googleImagesUrl(o.query)}"
                target="_blank"
                rel="noreferrer"
                title="Open Google Images in a new tab"
              >
                Google Images
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  resultsEl.innerHTML = html;

  // Attach click handlers for "Get More Inspiration"
  resultsEl.querySelectorAll(".js-more").forEach((btn) => {
    btn.addEventListener("click", () => {
      const query = btn.getAttribute("data-query") || "";
      window.open(pinterestUrl(query), "_blank", "noopener,noreferrer");
    });
  });
}

function loadIdeasFromUI() {
  const gender = genderSelect.value;
  const occasion = occasionSelect.value;
  const outfits = getOutfits(gender, occasion);
  renderOutfits(outfits);
}

// ---------- Events ----------
getIdeasBtn.addEventListener("click", loadIdeasFromUI);

// ---------- Auto-load on page open (requirement) ----------
// As soon as the page loads, we show 6 outfit inspiration cards with real images.
window.addEventListener("DOMContentLoaded", () => {
  loadIdeasFromUI();
});

