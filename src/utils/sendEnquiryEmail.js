export async function sendEnquiryEmail({ formData, categoryLabel }) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!accessKey) {
    return { ok: true, skipped: true };
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New OT Closet Appointment Enquiry — ${categoryLabel}`,
      from_name: 'OT Closet Website',
      name: formData.name,
      phone: formData.phone,
      email: formData.email || 'Not provided',
      category: categoryLabel,
      age_group: formData.ageGroup,
      service_of_interest: formData.service,
      preferred_date: formData.prefDate,
      preferred_time: formData.prefTime,
      consent_confirmed: 'Yes (Enquiry only, manual confirmation required)',
    }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Could not send email notification.');
  }
  return { ok: true, skipped: false };
}