// Return a VS Code codicon class for a given file object from FILES.

export function iconForFile(file) {
  if (!file) return 'codicon codicon-file';

  const { path, kind, template } = file;

  if (kind === 'page') {
    switch (template) {
      case 'about':
        return 'codicon codicon-account';

      case 'experience':
        return 'codicon codicon-briefcase';

      case 'resume':
        return 'codicon codicon-file-pdf';

      case 'vsportfolio':
        return 'icon-vscode';

      case 'rlagent':
        return 'icon-rl';

      case 'wikilink':
        return 'codicon codicon-globe';

      case 'sentencebuilder':
        return 'codicon codicon-symbol-key';

      case 'airport':
        return 'icon-airport';

      case 'frontierbrain':
        return 'icon-frontierbrain';

      case 'lepredict':
        return 'codicon codicon-graph-line';

      case 'github':

  return 'codicon codicon-mark-github';

      case 'contactme':
        return 'codicon codicon-terminal';

      default:
        return 'codicon codicon-library';
    }
  }
}
