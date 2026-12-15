async function enviarScript(scriptText){
    const lines = scriptText.split(/[\n\t]+/).map(line => line.trim()).filter(line => line);
    const main = document.querySelector("#main");
    const textarea = main && main.querySelector(`div[contenteditable="true"]`);

    if(!textarea) throw new Error("Não há uma conversa aberta");

    for(let i = 0; i < lines.length; i++){
        const line = lines[i];
        console.log(line);

        textarea.focus();
        document.execCommand('insertText', false, line);
        textarea.dispatchEvent(new Event('change', {bubbles: true}));

        await new Promise(resolve => setTimeout(resolve, 100));
        (main.querySelector(`[data-testid="send"]`) || main.querySelector(`[data-icon="send"]`)).click();

        if(i !== lines.length - 1) await new Promise(resolve => setTimeout(resolve, 250));
    }

    return lines.length;
}

enviarScript(`
COLE A HISTÓRIA DO PALMEIRAS AQUI
`).then(e => console.log(`Código finalizado, ${e} mensagens enviadas`)).catch(console.error);
