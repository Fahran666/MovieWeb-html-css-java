$(document).ready(function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;

    $('#resetPasswordForm').on('submit', function(e) {
        e.preventDefault();
        
        $('#emailError, #newPasswordError, #confirmPasswordError').addClass('hidden');
        
        const email = $('#email').val().trim();
        const newPassword = $('#newPassword').val().trim();
        const confirmPassword = $('#confirmPassword').val().trim();
        
        // Validate email
        if (!emailRegex.test(email)) {
            $('#emailError').removeClass('hidden');
            return;
        }
        
        // Validate password
        if (!passwordRegex.test(newPassword)) {
            $('#newPasswordError').removeClass('hidden');
            return;
        }
        
        // Validate confirm password
        if (newPassword !== confirmPassword) {
            $('#confirmPasswordError').removeClass('hidden');
            return;
        }
        
        // Simulate password reset request
        $.ajax({
            url: '/reset-password',
            method: 'POST',
            data: { email: email, newPassword: newPassword },
            success: function(response) {
                $('#resetPasswordForm').slideUp(300);
                $('#successMessage').slideDown(300);
            },
            error: function(xhr) {
                alert('An error occurred. Please try again.');
            }
        });
    });
});
