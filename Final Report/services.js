document.addEventListener("DOMContentLoaded", () => {
  const name = document.getElementById("serviceName");
  const price = document.getElementById("servicePrice");
  const desc = document.getElementById("serviceDesc");
  const result = document.getElementById("result");

  document.getElementById("saveBtn").addEventListener("click", () => {
    const service = {
      name: name.value.trim(),
      price: price.value.trim(),
      desc: desc.value.trim(),
    };

    if (!service.name || !service.price || !service.desc) {
      alert("Please fill all fields!");
      return;
    }

    localStorage.setItem("petService", JSON.stringify(service));
    result.innerHTML = `<span class="text-success">Saved successfully!</span>`;
    document.getElementById("serviceForm").reset();
  });

  document.getElementById("loadBtn").addEventListener("click", () => {
    const saved = localStorage.getItem("petService");
    if (saved) {
      const s = JSON.parse(saved);
      result.innerHTML = `
        <strong>${s.name}</strong> - $${s.price}<br>${s.desc}
      `;
    } else {
      result.innerHTML = `<span class="text-danger">No service found.</span>`;
    }
  });

  document.getElementById("clearBtn").addEventListener("click", () => {
    localStorage.removeItem("petService");
    result.innerHTML = `<span class="text-danger">Cleared.</span>`;
  });
});

