import * as me from "melonjs";

import { GAME_WIDTH, GAME_HEIGHT } from "./config.js";

class MenuStage extends me.Stage {
	onResetEvent() {
		me.game.world.reset();

		me.game.world.backgroundColor.parseCSS("#202020");

		const centerX = me.game.viewport.width / 2;
		const centerY = me.game.viewport.height / 2;

		const text = new me.Text(centerX, centerY, {
			font: "Arial",
			size: 24,
			fillStyle: "#ffffff",
			textBaseline: "middle",
			textAlign: "center",
			text: "melon.js works",
		});

		me.game.world.addChild(text);
	}
}

export function boot() {
	me.device.onReady(function () {
		me.video.init(GAME_WIDTH, GAME_HEIGHT, {
			parent: "game-stack",
			renderer: me.video.AUTO,
			scale: "auto",
			scaleMethod: "stretch",
		});

		me.state.set(me.state.MENU, new MenuStage());
		//me.state.set(me.state.PLAY, new PlayStage());

		me.state.change(me.state.MENU);
	});
}
