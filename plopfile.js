const fs = require('fs');
const path = require('path');

module.exports = function (plop) {
  plop.setPrompt('select', require('inquirer-select-prompt'));

  plop.setGenerator('sseoku-template', {
    description: '🧱 Create a new project from sseoku template',
    prompts: [
      {
        type: 'select',
        name: 'framework',
        message: 'Choose your framework',
        choices: ['react', 'next']
      },
      {
        type: 'select',
        name: 'style',
        message: 'Choose your styling method',
        choices: ['tailwind', 'sass', 'emotion']
      },
      {
        type: 'select',
        name: 'directory',
        message: 'Choose base directory structure',
        choices: ['src', 'app']
      },
      {
        type: 'select',
        name: 'svg',
        message: 'Use SVG as component?',
        choices: ['yes', 'no']
      },
      {
        type: 'select',
        name: 'husky',
        message: 'Setup husky + lint-staged?',
        choices: ['yes', 'no']
      }
    ],
    actions: function(data) {
      const templateDir = `template-${data.framework}`;
      const basePath = `${templateDir}/${data.directory}`;

      return [
        {
          type: 'addMany',
          destination: 'output/',
          base: basePath,
          templateFiles: `${basePath}/**/*`,
          abortOnFail: true
        },
        {
          type: 'modify',
          path: 'output/package.json',
          pattern: /__STYLE__/g,
          template: data.style
        }
      ];
    }
  });
};
