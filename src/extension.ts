import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	const commandTargets = {
		'extension.save': 'workbench.action.files.save',
		'extension.saveAll': 'workbench.action.files.saveAll',
		'extension.lineComment': 'editor.action.commentLine',
		'extension.toggleTerminal': 'workbench.action.terminal.toggleTerminal',
		'extension.showCommands': 'workbench.action.showCommands'
	};

	for (const [command, target] of Object.entries(commandTargets)) {
		context.subscriptions.push(
			vscode.commands.registerCommand(command, () => vscode.commands.executeCommand(target))
		);
	}

	context.subscriptions.push(vscode.commands.registerCommand('extension.beautify', () => {
		const hasSelection = vscode.window.activeTextEditor?.selection.isEmpty === false;
		return vscode.commands.executeCommand(hasSelection ? 'editor.action.formatSelection' : 'editor.action.formatDocument');
	}));
}
