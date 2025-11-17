class MemeGenerator {
    constructor() {
        this.canvas = document.getElementById('memeCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.image = null;
        
        this.topText = '';
        this.bottomText = '';
        this.fontSize = 40;
        this.textColor = '#FFFFFF';
        this.strokeColor = '#000000';
        
        this.initializeElements();
        this.attachEventListeners();
    }
    
    initializeElements() {
        this.imageUpload = document.getElementById('imageUpload');
        this.topTextInput = document.getElementById('topText');
        this.bottomTextInput = document.getElementById('bottomText');
        this.fontSizeInput = document.getElementById('fontSize');
        this.fontSizeValue = document.getElementById('fontSizeValue');
        this.textColorInput = document.getElementById('textColor');
        this.strokeColorInput = document.getElementById('strokeColor');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.placeholder = document.getElementById('placeholder');
    }
    
    attachEventListeners() {
        this.imageUpload.addEventListener('change', (e) => this.handleImageUpload(e));
        this.topTextInput.addEventListener('input', (e) => {
            this.topText = e.target.value.toUpperCase();
            this.drawMeme();
        });
        this.bottomTextInput.addEventListener('input', (e) => {
            this.bottomText = e.target.value.toUpperCase();
            this.drawMeme();
        });
        this.fontSizeInput.addEventListener('input', (e) => {
            this.fontSize = parseInt(e.target.value);
            this.fontSizeValue.textContent = `${this.fontSize}px`;
            this.drawMeme();
        });
        this.textColorInput.addEventListener('input', (e) => {
            this.textColor = e.target.value;
            this.drawMeme();
        });
        this.strokeColorInput.addEventListener('input', (e) => {
            this.strokeColor = e.target.value;
            this.drawMeme();
        });
        this.downloadBtn.addEventListener('click', () => this.downloadMeme());
    }
    
    handleImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                this.image = img;
                this.setupCanvas();
                this.drawMeme();
                this.placeholder.classList.add('hidden');
                this.canvas.classList.add('active');
                this.downloadBtn.disabled = false;
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
    
    setupCanvas() {
        const maxWidth = 800;
        const scale = Math.min(maxWidth / this.image.width, 1);
        
        this.canvas.width = this.image.width * scale;
        this.canvas.height = this.image.height * scale;
    }
    
    drawMeme() {
        if (!this.image) return;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.drawImage(this.image, 0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.font = `bold ${this.fontSize}px Impact, sans-serif`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'top';
        this.ctx.fillStyle = this.textColor;
        this.ctx.strokeStyle = this.strokeColor;
        this.ctx.lineWidth = this.fontSize / 20;
        
        const centerX = this.canvas.width / 2;
        const padding = 20;
        
        if (this.topText) {
            const lines = this.wrapText(this.topText, this.canvas.width - padding * 2);
            lines.forEach((line, index) => {
                const y = padding + (index * this.fontSize * 1.2);
                this.ctx.strokeText(line, centerX, y);
                this.ctx.fillText(line, centerX, y);
            });
        }
        
        if (this.bottomText) {
            this.ctx.textBaseline = 'bottom';
            const lines = this.wrapText(this.bottomText, this.canvas.width - padding * 2);
            lines.reverse().forEach((line, index) => {
                const y = this.canvas.height - padding - (index * this.fontSize * 1.2);
                this.ctx.strokeText(line, centerX, y);
                this.ctx.fillText(line, centerX, y);
            });
        }
    }
    
    wrapText(text, maxWidth) {
        const words = text.split(' ');
        const lines = [];
        let currentLine = words[0];
        
        for (let i = 1; i < words.length; i++) {
            const word = words[i];
            const width = this.ctx.measureText(currentLine + ' ' + word).width;
            
            if (width < maxWidth) {
                currentLine += ' ' + word;
            } else {
                lines.push(currentLine);
                currentLine = word;
            }
        }
        lines.push(currentLine);
        return lines;
    }
    
    downloadMeme() {
        if (!this.image) return;
        
        const link = document.createElement('a');
        link.download = `meme-${Date.now()}.png`;
        link.href = this.canvas.toDataURL('image/png');
        link.click();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new MemeGenerator();
});


