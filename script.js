
function randomColor(){
    const letters = '0123456789ABCDEF';
    let color = '#';

    for(let i=0;i<6;i++){
        color += letters[Math.floor(Math.random()*16)];
    }

    return color;
}

function generateColors(){
    const palette = document.getElementById('palette');
    palette.innerHTML = '';

    for(let i=0;i<6;i++){
        const color = randomColor();

        const box = document.createElement('div');
        box.className = 'color-box';
        box.style.background = color;
        box.innerHTML = color;

        palette.appendChild(box);
    }
}

function generateCats(){
    const table = document.getElementById('catTable');

    table.innerHTML = `
    <tr>
        <th>Name</th>
        <th>Breed</th>
        <th>Age</th>
    </tr>

    <tr>
        <td>Millie</td>
        <td>Persian</td>
        <td>2</td>
    </tr>

    <tr>
        <td>Milo</td>
        <td>Siamese</td>
        <td>1</td>
    </tr>

    <tr>
        <td>Miles</td>
        <td>Maine Coon</td>
        <td>3</td>
    </tr>

    <tr>
        <td>Kishka</td>
        <td>Domestic Shorthair</td>
        <td>2</td>
    </tr>
    <tr>
        <td>Koti</td>
        <td>British Shorthair</td>
        <td>4</td>
    </tr>
    `;
}

function openModal(){
    document.getElementById('modal').style.display = 'block';
}

function closeModal(){
    document.getElementById('modal').style.display = 'none';
}
