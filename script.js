/*** validation*/

 (function () {
      const form = document.getElementById('signupForm');
      const password = document.getElementById('password');
      const confirmPassword = document.getElementById('confirmPassword');
      const successMessage = document.getElementById('successMessage');

      // custom validity in password or confirm password//
      function updateConfirmValidity() {
        if (confirmPassword.value === "") {
          confirmPassword.setCustomValidity('');
        } else if (password.value !== confirmPassword.value) {
          confirmPassword.setCustomValidity('Passwords do not match');
        } else {
          confirmPassword.setCustomValidity('');
        }
      }

      confirmPassword.addEventListener('input', updateConfirmValidity);
    // When the password changes//
      password.addEventListener('input', function () {
        updateConfirmValidity();
      });

      form.addEventListener('submit', function (e) {
        form.classList.add('was-validated');
        updateConfirmValidity();

        // If form is invalid//
        if (!form.checkValidity()) {
          e.preventDefault();
          e.stopPropagation();
          successMessage.style.display = 'none';
          return;
        }

        // If valid//
        e.preventDefault();
        successMessage.style.display = 'block';
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });

        form.reset();
        // remove validation visuals until next submit//
        setTimeout(() => {
          form.classList.remove('was-validated');
          successMessage.style.display = 'none';
        }, 3000);
      });
    })();