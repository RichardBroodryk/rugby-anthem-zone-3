import { API_BASE_URL } from "../../config/api";
import { useEffect, useState } from "react";

export default function ApiLeaguesDebugPage() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      // Goes through the RAZ backend proxy: no API key in the browser.
      const res = await fetch(`${API_BASE_URL}/api/apisports/leagues`);

      const json = await res.json();

      console.log("🔥 ALL LEAGUES:", json);

      const leagues = json.response || [];

setData(leagues);

// 🔥 expose globally for console debug
(window as any).apiLeagues = leagues;
    }

    load();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>API LEAGUES DEBUG</h1>

      <p>Total: {data.length}</p>

      <pre
        style={{
          maxHeight: 500,
          overflow: "auto",
          background: "#111",
          color: "#0f0",
          padding: 10,
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}