"use server";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export async function submitContactForm(data: ContactFormData) {
  // Validate
  if (!data.name || data.name.length < 2) {
    return { success: false, error: "Name is required" };
  }
  if (!data.email || !data.email.includes("@")) {
    return { success: false, error: "Valid email is required" };
  }
  if (!data.message || data.message.length < 10) {
    return { success: false, error: "Message must be at least 10 characters" };
  }

  // In production, integrate with email service (Resend, SendGrid, etc.)
  console.log("Contact form submission:", data);

  return { success: true, error: null };
}
