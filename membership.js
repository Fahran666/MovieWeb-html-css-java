document.getElementById("membership-form").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent the form from being submitted by default

  // Get values from the form inputs
  const fullName = document.getElementById("full-name").value;
  const phoneNumber = document.getElementById("phone-number").value;
  const email = document.getElementById("email").value;
  const packageSelected = document.getElementById("package").value;
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked') ? 
    document.querySelector('input[name="payment-method"]:checked').value : null; // Fixed the syntax here
  const termsChecked = document.getElementById("termsCheckbox").checked;

  // Validation
  if (!termsChecked) {
    alert("Please agree to the terms and conditions.");
    return;
  }

  if (!paymentMethod) {
    alert("Please select a payment method.");
    return;
  }

  // If all validations pass
  alert(`Thank you, ${fullName}! You selected the ${packageSelected} package and chose ${paymentMethod} as your payment method.`);
});

// Change background color on button click
$('#change-bg').on('click', function () {
  const colors = [
    'linear-gradient(135deg, #ff9a9e, #fad0c4)',
    'linear-gradient(135deg, #a18cd1, #fbc2eb)',
    'linear-gradient(135deg, #ffecd2, #fcb69f)',
    'linear-gradient(135deg, #1e1e2d, #4b4b61)'
  ];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  $('body').css('background', randomColor);
});

// Log key presses in input and select elements
$('input, select').on('keypress', function (event) {
  const inputName = $(this).attr('id');
  console.log(`Key pressed in ${inputName}: ${event.key}`); // Fixed template literal syntax
});

// Log package selection changes
$('#package').on('change', function () {
  const packageSelected = $(this).val();
  console.log(`Package selected: ${packageSelected}`); // Fixed template literal syntax
  if (packageSelected === 'premium') {
    console.log('Premium package selected. Additional features will be enabled.');
  } else if (packageSelected === 'basic') {
    console.log('Basic package selected. Limited features will be available.');
  }
});

// Log payment method selection changes
$('input[name="payment-method"]').on('change', function () { // Changed selector to target payment method inputs
  const paymentMethod = $(this).val();
  console.log(`Payment method selected: ${paymentMethod}`); // Fixed template literal syntax
  if (paymentMethod === 'credit-card') {
    console.log('Credit card selected. Additional payment information will be required.');
  } else if (paymentMethod === 'paypal') {
    console.log('PayPal selected. PayPal login will be required.');
  }
});

// Log terms and conditions checkbox changes
$('#termsCheckbox').on('change', function () { // Changed selector to target the correct checkbox
  const termsChecked = $(this).is(':checked');
  console.log(`Terms and conditions ${termsChecked ? 'accepted' : 'declined'}`); // Fixed template literal syntax
  if (termsChecked) {
    console.log('Terms and conditions accepted. Form submission will be enabled.');
  } else {
    console.log('Terms and conditions declined. Form submission will be disabled.');
  }
});