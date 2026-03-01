document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("requestForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector("button[type='submit']");
    submitBtn.disabled = true; // Disable button to prevent double submit

    const blood_type = document.getElementById("bloodType").value;
    const component_needed = document.getElementById("component").value;
    const quantity_required = parseInt(document.getElementById("units").value);
    const rec_hospital_id = 1; // Replace with actual hospital ID as needed

    try {
      const response = await fetch("http://localhost:5000/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rec_hospital_id,
          blood_type,
          component_needed,
          quantity_required,
        }),
      });

      const result = await response.json();
      console.log("Result from backend:", result);

      if (response.ok && result.success) {
        alert("Request submitted successfully!");
        form.reset();
      } else {
        alert("Error: " + (result.error || "Failed to submit request"));
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("Something went wrong while submitting the request.");
    } finally {
      submitBtn.disabled = false; // Re-enable submit button
    }
  });
});
