const SUPABASE_URL = "https://clznbcsepdqeyzsqbhfg.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNsem5iY3NlcGRxZXl6c3FiaGZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyNjQ2MDIsImV4cCI6MjA4Mzg0MDYwMn0.70XdXdmehGAHKpj7dMHgYRdGdqr0pILvLVMBaBAgPxk";

const TABLE = "pokemon";

const grid = document.getElementById("pokemonGrid");
const statusEl = document.getElementById("status");

async function fetchPokemon() {
  try {
    statusEl.textContent = "Loading Pokémon...";

    const endpoint = `${SUPABASE_URL}/rest/v1/${TABLE}?select=id,name,image_url&order=id.asc`;

    const res = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });

   
    

    const data = await res.json();

    statusEl.textContent = `Loaded ${data.length} Pokémon`;
    grid.innerHTML = "";

    data.forEach((p) => {
      const col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

      col.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img
            src="${p.image_url}"
            class="card-img-top"
            alt="${p.name}"
            style="height:200px; object-fit:contain; padding:12px; background:#fff;"
          />
          <div class="card-body text-center">
            <h5 class="card-title mb-0">${p.name}</h5>
          </div>
        </div>
      `;

      grid.appendChild(col);
    });
  } catch (err) {
    console.error(err);
    statusEl.textContent = err.message;
  }
}

fetchPokemon();
