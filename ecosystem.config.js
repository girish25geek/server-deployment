// /home/girish/apps/node-todo/ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'node-todo',
      script: 'index.js',
      cwd: '/home/girish/apps/node-todo',
      watch: false,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3007,
        HOST: '0.0.0.0'
      },
      // log directories (make sure they exist)
      error_file: '/home/girish/logs/node-todo/error.log',
      out_file: '/home/girish/logs/node-todo/out.log',
      pid_file: '/home/girish/run/node-todo.pid',
      instances: 1,
      autorestart: true
    }
  ]
};

