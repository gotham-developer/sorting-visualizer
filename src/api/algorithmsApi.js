const API = 'https://raw.githubusercontent.com/gotham-developer/sorting-algorithms-api/refs/heads/main/algorithms.json';

export async function loadAlgorithms() {
  try {
    const res = await fetch(API);
    const data = await res.json();

    const map = {};
    const order = Object.keys(data); // {/* Maintain API order for UI */}

    order.forEach((key) => {
      const item = data[key];

      map[key] = {
        id: normalizeId(item.id), // {/* Convert API ID → internal engine ID */}
        name: item.name,
        description: item.description ?? [],
        stable: item.stable,
        inPlace: item.in_place,
        complexity: {
          best: item.time_complexity?.best ?? '-',
          average: item.time_complexity?.average ?? '-',
          worst: item.time_complexity?.worst ?? '-',
          space: item.space_complexity ?? '-',
        },
        code: item.code, // {/* Preformatted code from API */}
      };
    });

    return { algorithmsMap: map, order };
  } catch (err) {
    console.error('Failed to fetch algorithms API:', err); // {/* Safe error fallback */}
    return { algorithmsMap: {}, order: [] };
  }
}

/* Normalize API IDs into sortingEngine IDs */
function normalizeId(id) {
  id = id.toLowerCase();

  if (id.includes('bubble')) return 'bubble';
  if (id.includes('insertion')) return 'insertion';
  if (id.includes('selection')) return 'selection';
  if (id.includes('merge')) return 'merge';
  if (id.includes('quick')) return 'quick';
  if (id.includes('heap')) return 'heap';

  return id; // {/* Default fallback */}
}
