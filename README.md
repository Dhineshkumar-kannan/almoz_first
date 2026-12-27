# Almoz — Website refresh

A responsive React website refresh for Almoz, built on the supplied Create React App project.

## Pages
- Home (`/`)
- About (`/about`)
- Services (`/services`)
- Products (`/product` and `/products`)
- Projects (`/projects`)
- Internships (`/internships`)
- Insights / Blog (`/blog`)
- Learning philosophy (`/testimonials` and legacy `/testimonals`)
- Contact (`/contact`)

## Run locally
```bash
npm install
npm start
```

## Production build
```bash
npm run build
```

## Contact form configuration (optional)
The contact form uses EmailJS. Add the following to a `.env` file in the project root to enable sending:
```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```
Restart the development server after changing environment variables. Do not commit private service credentials. The public key is intended for browser use; configure EmailJS restrictions and spam protection in your EmailJS account.

## Before launch
- Replace any sample project concepts with verified Almoz case studies and approved client details.
- Add confirmed business email, phone, address and social profile URLs if you want them displayed.
- Review the course list, internship terms, pricing, certificates and availability before publishing.
- Connect analytics, a privacy policy and any required cookie consent.
- Test the contact form using the production EmailJS template.
- Deploy the `build` output to your preferred static hosting provider.

## Design notes
The redesign uses the supplied logo and existing local visual assets. Abstract visual elements are CSS-built so the interface remains usable without third-party image hosting.
