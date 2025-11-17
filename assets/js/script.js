async function chargerActualites() {
    const container = document.getElementById("actu-container");

    // Liste des fichiers générés par Netlify CMS
    const fichiers = await fetch("/actualites/");
    const texte = await fichiers.text();

    // Extraire les noms .md (listing HTML auto généré)
    const regex = /href="([^"]+\.md)"/g;
    const liste = [];
    let match;

    while ((match = regex.exec(texte)) !== null) {
        liste.push("/actualites/" + match[1]);
    }

    // Charger chaque fichier .md
    for (let f of liste) {
        const contenu = await fetch(f).then(r => r.text());

        // Découper le front matter YAML
        const yamlMatch = contenu.match(/---([\s\S]*?)---/);
        const yamlText = yamlMatch ? yamlMatch[1] : "";
        const bodyText = contenu.replace(yamlMatch[0], "");

        // Extraire l'image si existante
        const imageMatch = yamlText.match(/image:\s*"([^"]+)"/);
        const image = imageMatch ? imageMatch[1] : null;

        const html = `
            <article>
                ${image ? `<img src="${image}" style="max-width:100%;">` : ""}
                <div>${marked.parse(bodyText)}</div>
            </article>
            <hr>
        `;

        container.innerHTML += html;
    }
}

chargerActualites();
