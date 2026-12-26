const path = require('path');
const Module = require('module');

const rootDir = path.join(__dirname, '..');
const extraModulePaths = [
  path.join(rootDir, 'node_modules'),
  path.join(rootDir, 'backend', 'node_modules')
];

process.env.NODE_PATH = extraModulePaths
  .concat(process.env.NODE_PATH ? process.env.NODE_PATH.split(path.delimiter) : [])
  .filter(Boolean)
  .join(path.delimiter);
Module._initPaths();

function loadLocalEnv() {
  const dotenvCandidates = [
    'dotenv',
    path.join(rootDir, 'backend', 'node_modules', 'dotenv')
  ];

  for (const candidate of dotenvCandidates) {
    try {
      require(candidate).config({
        path: path.join(rootDir, 'backend', '.env')
      });
      return;
    } catch (error) {
      if (!error || error.code !== 'MODULE_NOT_FOUND') {
        throw error;
      }
    }
  }
}

function restoreOriginalApiUrl(req) {
  if (!req || typeof req.url !== 'string') {
    return;
  }

  const currentPath = req.url.split('?')[0];
  if (currentPath !== '/api' && currentPath !== '/api/') {
    return;
  }

  const candidates = [
    req.headers['x-forwarded-uri'],
    req.headers['x-invoke-path'],
    req.headers['x-matched-path'],
    req.headers['x-vercel-original-path']
  ];

  for (const candidate of candidates) {
    if (!candidate || typeof candidate !== 'string') {
      continue;
    }

    let value = candidate;
    if (candidate.startsWith('http://') || candidate.startsWith('https://')) {
      try {
        const parsed = new URL(candidate);
        value = `${parsed.pathname}${parsed.search}`;
      } catch (error) {
        continue;
      }
    }

    if (value === '/api' || value.startsWith('/api/') || value.startsWith('/api?')) {
      req.url = value;
      return;
    }
  }
}

loadLocalEnv();

const app = require('../backend/src/app');

module.exports = (req, res) => {
  restoreOriginalApiUrl(req);
  return app(req, res);
};
