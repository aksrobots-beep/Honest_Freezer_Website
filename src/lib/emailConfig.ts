// Email Configuration for Honest Freezer
// Using Web3Forms for direct email sending (free, no signup required)

export const EMAIL_CONFIG = {
  // Web3Forms Configuration
  // Get your access key at: https://web3forms.com/ (free, just verify email)
  WEB3FORMS_ACCESS_KEY: "YOUR_ACCESS_KEY_HERE", // Replace with your access key
  
  // Recipient emails
  RECIPIENTS: {
    TO: "andy@aksuccess.com.my",
    CC: "mugun@aksuccess.com.my,mugun90@gmail.com",
  },
  
  // API endpoint
  API_URL: "https://api.web3forms.com/submit",
};

// Check if Web3Forms is configured
export const isEmailConfigured = (): boolean => {
  return EMAIL_CONFIG.WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE" && 
         EMAIL_CONFIG.WEB3FORMS_ACCESS_KEY.length > 0;
};

// Send email using Web3Forms
export const sendEmail = async (formData: {
  subject: string;
  name: string;
  email: string;
  message: string;
  [key: string]: string;
}): Promise<{ success: boolean; message: string }> => {
  
  if (!isEmailConfigured()) {
    // Return instructions if not configured
    return {
      success: false,
      message: "Email not configured. Please set up Web3Forms access key.",
    };
  }

  try {
    const response = await fetch(EMAIL_CONFIG.API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: EMAIL_CONFIG.WEB3FORMS_ACCESS_KEY,
        subject: formData.subject,
        from_name: formData.name,
        email: formData.email,
        message: formData.message,
        // Additional fields
        ...Object.fromEntries(
          Object.entries(formData).filter(
            ([key]) => !["subject", "name", "email", "message"].includes(key)
          )
        ),
      }),
    });

    const result = await response.json();

    if (result.success) {
      return { success: true, message: "Email sent successfully!" };
    } else {
      return { success: false, message: result.message || "Failed to send email" };
    }
  } catch (error) {
    console.error("Email send error:", error);
    return { success: false, message: "Network error. Please try again." };
  }
};

// Generate mailto link as fallback (not used when Web3Forms is configured)
export const generateMailtoLink = (
  subject: string,
  body: string
): string => {
  const mailto = `${EMAIL_CONFIG.RECIPIENTS.TO},${EMAIL_CONFIG.RECIPIENTS.CC}`;
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${mailto}?subject=${encodedSubject}&body=${encodedBody}`;
};
