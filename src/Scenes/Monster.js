class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        my.sprite.legL = this.add.sprite(this.bodyX - 40, this.bodyY + 70, "monsterParts", "leg_blueA.png");
        my.sprite.legR = this.add.sprite(this.bodyX + 40, this.bodyY + 70, "monsterParts", "leg_blueA.png");
        my.sprite.legL.flipX = true;

        my.sprite.armR = this.add.sprite(this.bodyX + 70, this.bodyY - 50, "monsterParts", "leg_armA.png");
        my.sprite.armR.flipY = true;
        my.sprite.armL = this.add.sprite(this.bodyX - 70, this.bodyY - 50, "monsterParts", "leg_armA.png");
        my.sprite.armL.flipY = true;
        my.sprite.armL.flipX = true;    

        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        my.sprite.eyeL = this.add.sprite(this.bodyX + 38, this.bodyY - 20, "monsterParts", "eye_blue.png");
        my.sprite.eyeR = this.add.sprite(this.bodyX - 38, this.bodyY - 20, "monsterParts", "eye_blue.png");

        my.sprite.mouth = this.add.sprite(this.bodyX, this.bodyY + 50, "monsterParts", "mouth_closed_happy.png");

        my.sprite.headaccR = this.add.sprite(this.bodyX + 17, this.bodyY - 100, "monsterParts", "detail_blue_antenna_large.png");
        my.sprite.headaccL = this.add.sprite(this.bodyX - 17, this.bodyY - 100, "monsterParts", "detail_blue_antenna_large.png");
        my.sprite.headaccL.flipX = true;

        
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.

        
        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        

        my.sprite.smile = this.add.sprite(this.bodyX, this.bodyY + 55, "monsterParts", "mouthA.png");
        my.sprite.smile.visible = false;

        my.sprite.fangs = this.add.sprite(this.bodyX, this.bodyY + 55, "monsterParts", "mouthB.png");
        my.sprite.fangs.visible = false;

        
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        this.sKey.on('down', () => {
            my.sprite.mouth.visible = false;
            my.sprite.smile.visible = true;
            my.sprite.fangs.visible = false;
        })

         this.fKey.on('down', () => {
            my.sprite.mouth.visible = false;
            my.sprite.smile.visible = false;
            my.sprite.fangs.visible = true;
        })
    
        let speed = 1;
        if (this.aKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x -= speed;
            }
        }

        if (this.dKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x += speed;
            }
        }
    }
}