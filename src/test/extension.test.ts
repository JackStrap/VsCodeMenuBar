import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Editor toolbar', () => {
	test('Toolbar commands are contributed and registered', async () => {
		const extension = vscode.extensions.getExtension('JackStrap.jackmenubar');
		assert.ok(extension);
		await extension.activate();

		const { commands, menus } = extension.packageJSON.contributes;
		const contributed: { command: string }[] = commands;
		const toolbar: { command: string }[] = menus['editor/title'];
		const registered = await vscode.commands.getCommands();
		for (const { command } of toolbar) {
			assert.ok(contributed.some(item => item.command === command), `Not contributed: ${command}`);
			assert.ok(registered.includes(command), `Not registered: ${command}`);
		}
	});

	test('Beautify formats the selection when present and the document otherwise', async () => {
		const document = await vscode.workspace.openTextDocument({ language: 'plaintext', content: 'one\ntwo' });
		const editor = await vscode.window.showTextDocument(document);
		const selector = { language: 'plaintext', scheme: 'untitled' };
		const documentFormatter = vscode.languages.registerDocumentFormattingEditProvider(selector, {
			provideDocumentFormattingEdits: () => [vscode.TextEdit.insert(new vscode.Position(0, 0), 'formatted: ')]
		});
		const rangeFormatter = vscode.languages.registerDocumentRangeFormattingEditProvider(selector, {
			provideDocumentRangeFormattingEdits: (_, range) => [vscode.TextEdit.replace(range, 'formatted selection')]
		});

		try {
			editor.selection = new vscode.Selection(1, 0, 1, 3);
			await vscode.commands.executeCommand('extension.beautify');
			assert.strictEqual(document.getText(), 'one\nformatted selection');

			editor.selection = new vscode.Selection(0, 0, 0, 0);
			await vscode.commands.executeCommand('extension.beautify');
			assert.strictEqual(document.getText(), 'formatted: one\nformatted selection');
		} finally {
			documentFormatter.dispose();
			rangeFormatter.dispose();
			await vscode.commands.executeCommand('workbench.action.revertAndCloseActiveEditor');
		}
	});
});
