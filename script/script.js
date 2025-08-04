async function loadYaml() {
    try {
        const response = await fetch('/database/User.yaml');
        const yamlText = await response.text();
        const data = jsyaml.load(yamlText);
        return data;
    } catch (e) {
        console.log(e);
        return null;
    }
}

async function displayMembers() {
    const data = await loadYaml();
    if (!data) {
        console.error('Failed to load YAML data.');
        return;
    }

    const contentDiv = document.getElementById('content');
    const colors = ['bg-blue-100', 'bg-green-100', 'bg-yellow-100', 'bg-purple-100'];

    data.anggota.forEach((member, index) => {
        const section = document.createElement('section');
        section.className = `member-section box-content size-70 h-80 shadow-md ${colors[index % colors.length]}`;

        section.innerHTML = `
            <div class="text-center box-content size-60 h-70">

                <img src="${member.foto}" alt="${member.nama}" class="mx-auto transition delay-150 duration-300 
                ease-in-out hover:-translate-y-1 hover:scale-110 profile-pic" data-member-index="${index}">

                <h2 class="font-bold">${member.nama}</h2>
                
                <p>Hobi: ${member.hobi}</p>
                
                <p>caption: <i>${member.caption}</i></p>
                
            </div>
        `;

        contentDiv.appendChild(section);
    });

    // click event buat pp
    document.querySelectorAll('.profile-pic').forEach(img => {
        img.addEventListener('click', function() {
            const memberIndex = this.getAttribute('data-member-index');
            showPopup(data.anggota[memberIndex]);
        });
    });
}

function showPopup(member) {
    const popupDiv = document.createElement('div');
    popupDiv.className = 'popup';
    popupDiv.innerHTML = `
        <div class="popup-content">

            <img src="${member.foto}" alt="${member.nama}" class="mx-auto profile-pic">
            
            <h2 class="font-bold">${member.nama}</h2>

            <p>Moto hidup: <br> <i>${member.Motto}<i></i></p>
            
            <button class="close-popup transition delay-50 duration-300 ease-out 
            hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 shadow-lg shadow-cyan-500/50">Tutup</button>

        </div>
    `;

    document.body.appendChild(popupDiv);

    // tutup
    popupDiv.querySelector('.close-popup').addEventListener('click', function() {
        popupDiv.remove();
    });
}

displayMembers();