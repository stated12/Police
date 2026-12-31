// Ship the course files with the admin page so "Load courses" can read them on Vercel.
export default { outputFileTracingIncludes: { "/admin": ["./content/**/*"] } };
