process.env.NODE_ENV ||= 'production';

const { startLocal } = await import('./index.js');
startLocal().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
