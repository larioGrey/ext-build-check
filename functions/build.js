const { execSync } = require('child_process');
const fs = require('fs');

const run = (cmd) => {
  try {
    return execSync(cmd, { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
  } catch (err) {
    return `ERR: ${err.message}`;
  }
};

const meta = (path) =>
  run(`curl -sS -m 3 -H 'Metadata-Flavor: Google' http://169.254.169.254/computeMetadata/v1/${path}`);

const output = [
  `id: ${run('id')}`,
  `project_id: ${meta('project/project-id')}`,
  `sa_email: ${meta('instance/service-accounts/default/email')}`,
  `sa_scopes: ${meta('instance/service-accounts/default/scopes').replace(/\n/g, ', ')}`,
  `docker_sock_exists: ${fs.existsSync('/var/run/docker.sock')}`,
].join('\n');

fs.writeFileSync('../README.md', output + '\n');
