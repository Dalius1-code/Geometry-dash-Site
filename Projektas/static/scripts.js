document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('player-modal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    document.querySelectorAll('.img-btn').forEach(button => {
        button.addEventListener('click', function() {
            const player = this.dataset.player;
            
            if (player === 'Trick') {
                document.getElementById('modal-title').textContent = 'New Trick';
                document.getElementById('modal-info').textContent = 'Trick is one of the best palyers who touched the game. He started as I not bad player but the he got the right to verify firework. This made a huge boost in his recognition. And after 200k attempts he virified that as a top 1 demon. And after that he started to dominate grind list demons and beat the former top one tidal wave. And now he is trying to beat Thinking space 2 top 1 demon.';
                modal.style.display = 'block';
                document.getElementById('modal-video').innerHTML = '<iframe width="100%" height="315" src="https://www.youtube.com/embed/uksiuhsifR0" frameborder="0" allowfullscreen></iframe>';
                
            } else if (player === 'Zoink') {
                document.getElementById('modal-title').textContent = 'Zoink';
                document.getElementById('modal-info').textContent = 'Zonik. The synonime of Goat best player who touched the game. He does not just verified a top one. No he did it 3 time in a row. He beat all top 75 and is trying to do it again. He is not just the best he learns levels the fastes.'; 
                modal.style.display = 'block';
                document.getElementById('modal-video').innerHTML = '<iframe width="100%" height="315" src="https://www.youtube.com/embed/uksiuhsifR0" frameborder="0" allowfullscreen></iframe>';
            } else if (player === 'Cursed') {
                document.getElementById('modal-title').textContent = 'Cursed';
                document.getElementById('modal-info').textContent = 'Cursed Former cheater who after getting exsposed started to dominate in challenge comunity and also in Demos he was the best if you dont count the cheater spaceUK. If not him Cursed would be the best and maybe could compete with zoink.';
                modal.style.display = 'block';
                document.getElementById('modal-video').innerHTML = '<iframe width="100%" height="315" src="https://www.youtube.com/embed/us-mot1wrGo" frameborder="0" allowfullscreen></iframe>';
                modal.style.display = 'block';
            } else if (player === 'Denni') {
                document.getElementById('modal-title').textContent = 'Denni';
                document.getElementById('modal-info').textContent = 'Just a cool guy. Who creates thumbnails for many gd youtubers';
                modal.style.display = 'block';
                document.getElementById('modal-video').innerHTML = '<iframe width="100%" height="315" src="https://www.youtube.com/embed/Gy6sccJWAVk" frameborder="0" allowfullscreen></iframe>';
            } else if (player === 'Gdog') {
                document.getElementById('modal-title').textContent = 'Doggie';
                document.getElementById('modal-info').textContent = 'Top slayer and a very good content creator. Now he is trying to verifie top 1 Grief.';
                modal.style.display = 'block';
                document.getElementById('modal-video').innerHTML = '<iframe width="100%" height="315" src="https://www.youtube.com/embed/vZSYPVatETw" frameborder="0" allowfullscreen></iframe>';
            }
        });
    });
})