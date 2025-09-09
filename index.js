
    // Create form
    const form = document.createElement("form");

    // Name
    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Name: ";
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "name";
    nameInput.required = true;
    form.appendChild(nameLabel);
    form.appendChild(nameInput);
    form.appendChild(document.createElement("br"));

    // Email
    const emailLabel = document.createElement("label");
    emailLabel.textContent = "Email: ";
    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.id = "email";
    emailInput.required = true;
    form.appendChild(emailLabel);
    form.appendChild(emailInput);
    form.appendChild(document.createElement("br"));

    // Password
    const passLabel = document.createElement("label");
    passLabel.textContent = "Password: ";
    const passInput = document.createElement("input");
    passInput.type = "password";
    passInput.id = "password";
    passInput.required = true;
    form.appendChild(passLabel);
    form.appendChild(passInput);
    form.appendChild(document.createElement("br"));

    // DOB
    const dobLabel = document.createElement("label");
    dobLabel.textContent = "Date of Birth: ";
    const dobInput = document.createElement("input");
    dobInput.type = "date";
    dobInput.id = "dob";
    dobInput.required = true;
    form.appendChild(dobLabel);
    form.appendChild(dobInput);
    form.appendChild(document.createElement("br"));

    // Submit button
    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Register";
    form.appendChild(submitBtn);

    // Message area
    const message = document.createElement("p");
    form.appendChild(message);

    // Append form to page
    document.getElementById("app").appendChild(form);

    // Validation & Submit
    form.addEventListener("submit", function(event) {
      event.preventDefault(); // stop refresh

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passInput.value.trim();
      const dob = dobInput.value;

      if (!name || !email || !password || !dob) {
        message.textContent = "⚠️ Please fill all fields.";
        message.style.color = "red";
        return;
      }

      // Simple email check
      const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if (!emailPattern.test(email)) {
        message.textContent = "⚠️ Invalid email format.";
        message.style.color = "red";
        return;
      }

      // Password rule: at least 6 chars
      if (password.length < 6) {
        message.textContent = "⚠️ Password must be at least 6 characters.";
        message.style.color = "red";
        return;
      }

      message.textContent = `✅ Registration successful! Welcome, ${name}.`;
      message.style.color = "green";

      form.reset();
    });

