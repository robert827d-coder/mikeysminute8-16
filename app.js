// Email Template Preview App
class EmailTemplateApp {
    constructor() {
        this.emailContainer = document.getElementById('emailTemplate');
        this.copyButton = document.getElementById('copyHtml');
        this.mobileButton = document.getElementById('previewMobile');
        this.desktopButton = document.getElementById('previewDesktop');
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.createNotificationElement();
    }

    bindEvents() {
        this.copyButton.addEventListener('click', () => this.copyEmailHTML());
        this.mobileButton.addEventListener('click', () => this.toggleMobileView());
        this.desktopButton.addEventListener('click', () => this.toggleDesktopView());
    }

    createNotificationElement() {
        this.notification = document.createElement('div');
        this.notification.className = 'copy-notification';
        this.notification.textContent = 'HTML template copied to clipboard!';
        document.body.appendChild(this.notification);
    }

    async copyEmailHTML() {
        try {
            // Get the email template HTML
            const emailWrapper = document.querySelector('.email-wrapper');
            const emailHTML = this.generateMailerLiteHTML(emailWrapper.innerHTML);
            
            // Copy to clipboard
            await navigator.clipboard.writeText(emailHTML);
            
            // Show notification
            this.showNotification();
            
        } catch (err) {
            console.error('Failed to copy HTML:', err);
            // Fallback for older browsers
            this.fallbackCopyToClipboard(this.generateMailerLiteHTML(document.querySelector('.email-wrapper').innerHTML));
        }
    }

    generateMailerLiteHTML(content) {
        return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <meta name="x-apple-disable-message-reformatting" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Michael Kumfer Newsletter - Restaurant of the Month</title>
    <!--[if gte mso 9]>
    <xml>
        <o:OfficeDocumentSettings>
            <o:AllowPNG/>
            <o:PixelsPerInch>96</o:PixelsPerInch>
        </o:OfficeDocumentSettings>
    </xml>
    <![endif]-->
    
    <style type="text/css">
        /* Reset styles */
        body, table, td, p, a, li, blockquote {
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
        }
        table, td {
            mso-table-lspace: 0pt;
            mso-table-rspace: 0pt;
        }
        img {
            -ms-interpolation-mode: bicubic;
            border: 0;
            height: auto;
            line-height: 100%;
            outline: none;
            text-decoration: none;
        }
        
        /* Mobile responsive styles */
        @media only screen and (max-width: 600px) {
            .mobile-center {
                text-align: center !important;
            }
            .mobile-block {
                display: block !important;
                width: 100% !important;
            }
            .mobile-padding {
                padding: 15px !important;
            }
            .mobile-font-size {
                font-size: 14px !important;
            }
            .mobile-button {
                display: block !important;
                margin: 10px auto !important;
                width: 90% !important;
            }
        }
        
        /* Outlook specific */
        <!--[if mso]>
        table {
            border-collapse: collapse;
        }
        <![endif]-->
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f5f5f5;">
    ${content}
</body>
</html>`;
    }

    fallbackCopyToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.showNotification();
        } catch (err) {
            console.error('Fallback copy failed:', err);
            alert('Unable to copy to clipboard. Please manually copy the HTML.');
        }
        
        document.body.removeChild(textArea);
    }

    showNotification() {
        this.notification.classList.add('show');
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 3000);
    }

    toggleMobileView() {
        this.emailContainer.className = 'email-container mobile-view';
        this.updateButtonStates('mobile');
    }

    toggleDesktopView() {
        this.emailContainer.className = 'email-container desktop-view';
        this.updateButtonStates('desktop');
    }

    updateButtonStates(activeView) {
        // Reset button states
        this.mobileButton.className = 'btn btn--secondary';
        this.desktopButton.className = 'btn btn--secondary';
        
        // Set active button
        if (activeView === 'mobile') {
            this.mobileButton.className = 'btn btn--primary';
        } else {
            this.desktopButton.className = 'btn btn--primary';
        }
    }
}

// Additional utility functions for email template
class EmailTemplateUtils {
    static validateEmailHTML(html) {
        // Basic validation for common email compatibility issues
        const issues = [];
        
        if (html.includes('position: absolute') || html.includes('position: fixed')) {
            issues.push('Warning: Absolute/fixed positioning may not work in all email clients');
        }
        
        if (html.includes('background-image') && !html.includes('background-color')) {
            issues.push('Tip: Always include background-color fallback for background images');
        }
        
        if (html.includes('display: flex') || html.includes('display: grid')) {
            issues.push('Warning: Modern layout properties may not work in older email clients');
        }
        
        return issues;
    }

    static generatePlainTextVersion(html) {
        // Create a plain text version for accessibility and email client fallbacks
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        
        // Remove script and style elements
        const scripts = tempDiv.querySelectorAll('script, style');
        scripts.forEach(el => el.remove());
        
        // Get text content and clean it up
        let plainText = tempDiv.textContent || tempDiv.innerText || '';
        
        // Clean up whitespace
        plainText = plainText.replace(/\s+/g, ' ').trim();
        
        // Add some basic formatting
        plainText = plainText.replace(/Restaurant of the Month/g, '\n\n** RESTAURANT OF THE MONTH **\n');
        plainText = plainText.replace(/Allen County Market Snapshot/g, '\n\n** MARKET SNAPSHOT **\n');
        
        return plainText;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const app = new EmailTemplateApp();
    
    // Set initial desktop view as active
    app.updateButtonStates('desktop');
    
    // Add some helpful console logs for developers
    console.log('📧 Michael Kumfer Email Template Preview Loaded');
    console.log('💡 Use the Copy HTML button to get MailerLite-compatible code');
    console.log('📱 Toggle between mobile and desktop previews');
    
    // Expose utilities for testing
    window.EmailTemplateUtils = EmailTemplateUtils;
    window.emailApp = app;
});

// Handle any runtime errors gracefully
window.addEventListener('error', function(e) {
    console.error('Email template error:', e.error);
});

// Optional: Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + C to copy HTML
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        const copyButton = document.getElementById('copyHtml');
        if (copyButton && !e.target.closest('.email-wrapper')) {
            e.preventDefault();
            copyButton.click();
        }
    }
    
    // M key for mobile preview
    if (e.key === 'm' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        document.getElementById('previewMobile').click();
    }
    
    // D key for desktop preview
    if (e.key === 'd' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        document.getElementById('previewDesktop').click();
    }
});