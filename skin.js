// Garden Gnome Software - Skin
// Pano2VR 5.2.2/15983
// Filename: mobile.ggsk
// Generated Вс дек 10 22:25:43 2017

function pano2vrSkin(player,base) {
	var ggSkinVars = [];
	ggSkinVars['ht_anivar1'] = true;
	ggSkinVars['360image'] = 0;
	ggSkinVars['360image_1'] = 0;
	var me=this;
	var flag=false;
	this.player=player;
	this.player.skinObj=this;
	this.divSkin=player.divSkin;
	this.ggUserdata=me.player.userdata;
	this.lastSize={ w: -1,h: -1 };
	var basePath="";
	// auto detect base path
	if (base=='?') {
		var scripts = document.getElementsByTagName('script');
		for(var i=0;i<scripts.length;i++) {
			var src=scripts[i].src;
			if (src.indexOf('skin.js')>=0) {
				var p=src.lastIndexOf('/');
				if (p>=0) {
					basePath=src.substr(0,p+1);
				}
			}
		}
	} else
	if (base) {
		basePath=base;
	}
	this.elementMouseDown=[];
	this.elementMouseOver=[];
	var cssPrefix='';
	var domTransition='transition';
	var domTransform='transform';
	var prefixes='Webkit,Moz,O,ms,Ms'.split(',');
	var i;
	if (typeof document.body.style['transform'] == 'undefined') {
		for(var i=0;i<prefixes.length;i++) {
			if (typeof document.body.style[prefixes[i] + 'Transform'] !== 'undefined') {
				cssPrefix='-' + prefixes[i].toLowerCase() + '-';
				domTransition=prefixes[i] + 'Transition';
				domTransform=prefixes[i] + 'Transform';
			}
		}
	}
	
	this.player.setMargins(0,0,0,0);
	
	this.updateSize=function(startElement) {
		var stack=[];
		stack.push(startElement);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdatePosition) {
				e.ggUpdatePosition();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	
	parameterToTransform=function(p) {
		var hs='translate(' + p.rx + 'px,' + p.ry + 'px) rotate(' + p.a + 'deg) scale(' + p.sx + ',' + p.sy + ')';
		return hs;
	}
	
	this.findElements=function(id,regex) {
		var r=[];
		var stack=[];
		var pat=new RegExp(id,'');
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (regex) {
				if (pat.test(e.ggId)) r.push(e);
			} else {
				if (e.ggId==id) r.push(e);
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
		return r;
	}
	
	this.addSkin=function() {
		var hs='';
		this.ggCurrentTime=new Date().getTime();
		this._rectangle_3=document.createElement('div');
		this._rectangle_3.ggId="Rectangle 3";
		this._rectangle_3.ggTop=-50;
		this._rectangle_3.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._rectangle_3.ggVisible=true;
		this._rectangle_3.className='ggskin ggskin_rectangle ';
		this._rectangle_3.ggType='rectangle';
		hs ='';
		hs+='background : #6c6c6c;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 50px;';
		hs+='left : 0px;';
		hs+='opacity : 0.5;';
		hs+='position : absolute;';
		hs+='top : -50px;';
		hs+='visibility : inherit;';
		hs+='width : 101%;';
		hs+='pointer-events:auto;';
		this._rectangle_3.setAttribute('style',hs);
		this._rectangle_3.style[domTransform + 'Origin']='50% 50%';
		me._rectangle_3.ggIsActive=function() {
			return false;
		}
		me._rectangle_3.ggElementNodeId=function() {
			return me.player.getCurrentNode();
		}
		me._rectangle_3.ggCurrentLogicStateVisible = -1;
		this._rectangle_3.ggUpdateConditionNodeChange=function () {
			var newLogicStateVisible;
			if (
				(me.player.getIsMobile() == true)
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._rectangle_3.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._rectangle_3.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._rectangle_3.style[domTransition]='';
				if (me._rectangle_3.ggCurrentLogicStateVisible == 0) {
					me._rectangle_3.style.visibility="hidden";
					me._rectangle_3.ggVisible=false;
				}
				else {
					me._rectangle_3.style.visibility=(Number(me._rectangle_3.style.opacity)>0||!me._rectangle_3.style.opacity)?'inherit':'hidden';
					me._rectangle_3.ggVisible=true;
				}
			}
		}
		this._rectangle_3.ggUpdatePosition=function (useTransition) {
			if (useTransition==='undefined') {
				useTransition = false;
			}
			if (!useTransition) {
				this.style[domTransition]='none';
			}
			if (this.parentNode) {
				var h=this.parentNode.offsetHeight;
					this.style.top=(this.ggTop - 0 + h) + 'px';
			}
		}
		this._rectangle_3.ggNodeChange=function () {
			me._rectangle_3.ggUpdateConditionNodeChange();
		}
		this.divSkin.appendChild(this._rectangle_3);
		this._controller2=document.createElement('div');
		this._controller2.ggId="controller2";
		this._controller2.ggLeft=-185;
		this._controller2.ggTop=-49;
		this._controller2.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._controller2.ggVisible=true;
		this._controller2.className='ggskin ggskin_container ';
		this._controller2.ggType='container';
		hs ='';
		hs+='height : 46px;';
		hs+='left : -185px;';
		hs+='position : absolute;';
		hs+='top : -49px;';
		hs+='visibility : inherit;';
		hs+='width : 181px;';
		hs+='pointer-events:none;';
		this._controller2.setAttribute('style',hs);
		this._controller2.style[domTransform + 'Origin']='50% 50%';
		me._controller2.ggIsActive=function() {
			return false;
		}
		me._controller2.ggElementNodeId=function() {
			return me.player.getCurrentNode();
		}
		this._controller2.ggUpdatePosition=function (useTransition) {
			if (useTransition==='undefined') {
				useTransition = false;
			}
			if (!useTransition) {
				this.style[domTransition]='none';
			}
			if (this.parentNode) {
				var w=this.parentNode.offsetWidth;
					this.style.left=(this.ggLeft - 0 + w) + 'px';
				var h=this.parentNode.offsetHeight;
					this.style.top=(this.ggTop - 0 + h) + 'px';
			}
		}
		this._image_2=document.createElement('div');
		this._image_2__img=document.createElement('img');
		this._image_2__img.className='ggskin ggskin_image';
		this._image_2__img.setAttribute('src',basePath + 'images/image_2.png');
		this._image_2__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._image_2__img.className='ggskin ggskin_image';
		this._image_2__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._image_2__img);
		this._image_2.appendChild(this._image_2__img);
		this._image_2.ggId="Image 2";
		this._image_2.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._image_2.ggVisible=true;
		this._image_2.className='ggskin ggskin_image ';
		this._image_2.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 140px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : 6px;';
		hs+='visibility : inherit;';
		hs+='width : 38px;';
		hs+='pointer-events:auto;';
		this._image_2.setAttribute('style',hs);
		this._image_2.style[domTransform + 'Origin']='50% 50%';
		me._image_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		me._image_2.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.player.getCurrentNode();
		}
		this._image_2.onclick=function (e) {
			me.player.toggleFullscreen();
		}
		this._image_2.onmouseover=function (e) {
			me.elementMouseOver['image_2']=true;
		}
		this._image_2.onmouseout=function (e) {
			me.elementMouseOver['image_2']=false;
		}
		this._image_2.ontouchend=function (e) {
			me.elementMouseOver['image_2']=false;
		}
		me._image_2.ggCurrentLogicStateAlpha = -1;
		this._image_2.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['image_2'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._image_2.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._image_2.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._image_2.style[domTransition]='opacity none, visibility none';
				if (me._image_2.ggCurrentLogicStateAlpha == 0) {
					me._image_2.style.visibility=me._image_2.ggVisible?'inherit':'hidden';
					me._image_2.style.opacity=1;
				}
				else {
					me._image_2.style.visibility=me._image_2.ggVisible?'inherit':'hidden';
					me._image_2.style.opacity=0.7;
				}
			}
		}
		this._image_2.ggUpdatePosition=function (useTransition) {
		}
		this._controller2.appendChild(this._image_2);
		this.divSkin.appendChild(this._controller2);
		this._controller=document.createElement('div');
		this._controller.ggId="controller";
		this._controller.ggLeft=-145;
		this._controller.ggTop=-46;
		this._controller.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._controller.ggVisible=true;
		this._controller.className='ggskin ggskin_container ';
		this._controller.ggType='container';
		hs ='';
		hs+='height : 43px;';
		hs+='left : -145px;';
		hs+='position : absolute;';
		hs+='top : -46px;';
		hs+='visibility : inherit;';
		hs+='width : 295px;';
		hs+='pointer-events:none;';
		this._controller.setAttribute('style',hs);
		this._controller.style[domTransform + 'Origin']='50% 50%';
		me._controller.ggIsActive=function() {
			return false;
		}
		me._controller.ggElementNodeId=function() {
			return me.player.getCurrentNode();
		}
		me._controller.ggCurrentLogicStateVisible = -1;
		this._controller.ggUpdateConditionNodeChange=function () {
			var newLogicStateVisible;
			if (
				(me.player.getIsMobile() == true)
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._controller.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._controller.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._controller.style[domTransition]='';
				if (me._controller.ggCurrentLogicStateVisible == 0) {
					me._controller.style.visibility="hidden";
					me._controller.ggVisible=false;
				}
				else {
					me._controller.style.visibility=(Number(me._controller.style.opacity)>0||!me._controller.style.opacity)?'inherit':'hidden';
					me._controller.ggVisible=true;
				}
			}
		}
		this._controller.ggUpdatePosition=function (useTransition) {
			if (useTransition==='undefined') {
				useTransition = false;
			}
			if (!useTransition) {
				this.style[domTransition]='none';
			}
			if (this.parentNode) {
				var w=this.parentNode.offsetWidth;
					this.style.left=(this.ggLeft - 0 + w/2) + 'px';
				var h=this.parentNode.offsetHeight;
					this.style.top=(this.ggTop - 0 + h) + 'px';
			}
		}
		this._controller.ggNodeChange=function () {
			me._controller.ggUpdateConditionNodeChange();
		}
		this._image_3=document.createElement('div');
		this._image_3__img=document.createElement('img');
		this._image_3__img.className='ggskin ggskin_image';
		this._image_3__img.setAttribute('src',basePath + 'images/image_3.png');
		this._image_3__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._image_3__img.className='ggskin ggskin_image';
		this._image_3__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._image_3__img);
		this._image_3.appendChild(this._image_3__img);
		this._image_3.ggId="Image 3";
		this._image_3.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._image_3.ggVisible=true;
		this._image_3.className='ggskin ggskin_image ';
		this._image_3.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 254px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : 3px;';
		hs+='visibility : inherit;';
		hs+='width : 38px;';
		hs+='pointer-events:auto;';
		this._image_3.setAttribute('style',hs);
		this._image_3.style[domTransform + 'Origin']='50% 50%';
		me._image_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		me._image_3.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.player.getCurrentNode();
		}
		this._image_3.onclick=function (e) {
			me.player.toggleAutorotate();
		}
		this._image_3.onmouseover=function (e) {
			me.elementMouseOver['image_3']=true;
		}
		this._image_3.onmouseout=function (e) {
			me.elementMouseOver['image_3']=false;
		}
		this._image_3.ontouchend=function (e) {
			me.elementMouseOver['image_3']=false;
		}
		me._image_3.ggCurrentLogicStateAlpha = -1;
		this._image_3.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['image_3'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._image_3.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._image_3.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._image_3.style[domTransition]='opacity none, visibility none';
				if (me._image_3.ggCurrentLogicStateAlpha == 0) {
					me._image_3.style.visibility=me._image_3.ggVisible?'inherit':'hidden';
					me._image_3.style.opacity=1;
				}
				else {
					me._image_3.style.visibility=me._image_3.ggVisible?'inherit':'hidden';
					me._image_3.style.opacity=0.7;
				}
			}
		}
		this._image_3.ggUpdatePosition=function (useTransition) {
		}
		this._controller.appendChild(this._image_3);
		this._move_right=document.createElement('div');
		this._move_right__img=document.createElement('img');
		this._move_right__img.className='ggskin ggskin_button';
		this._move_right__img.setAttribute('src',basePath + 'images/move_right.png');
		this._move_right__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._move_right__img.className='ggskin ggskin_button';
		this._move_right__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._move_right__img);
		this._move_right.appendChild(this._move_right__img);
		this._move_right.ggId="move_right";
		this._move_right.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._move_right.ggVisible=true;
		this._move_right.className='ggskin ggskin_button ';
		this._move_right.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 37px;';
		hs+='left : 212px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : 3px;';
		hs+='visibility : inherit;';
		hs+='width : 37px;';
		hs+='pointer-events:auto;';
		this._move_right.setAttribute('style',hs);
		this._move_right.style[domTransform + 'Origin']='50% 50%';
		me._move_right.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		me._move_right.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.player.getCurrentNode();
		}
		this._move_right.onmouseover=function (e) {
			me.elementMouseOver['move_right']=true;
		}
		this._move_right.onmouseout=function (e) {
			me.elementMouseDown['move_right']=false;
			me.elementMouseOver['move_right']=false;
		}
		this._move_right.onmousedown=function (e) {
			me.elementMouseDown['move_right']=true;
		}
		this._move_right.onmouseup=function (e) {
			me.elementMouseDown['move_right']=false;
		}
		this._move_right.ontouchend=function (e) {
			me.elementMouseDown['move_right']=false;
			me.elementMouseOver['move_right']=false;
		}
		me._move_right.ggCurrentLogicStateAlpha = -1;
		this._move_right.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['move_right'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._move_right.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._move_right.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._move_right.style[domTransition]='opacity none, visibility none';
				if (me._move_right.ggCurrentLogicStateAlpha == 0) {
					me._move_right.style.visibility=me._move_right.ggVisible?'inherit':'hidden';
					me._move_right.style.opacity=1;
				}
				else {
					me._move_right.style.visibility=me._move_right.ggVisible?'inherit':'hidden';
					me._move_right.style.opacity=0.7;
				}
			}
		}
		this._move_right.ggUpdatePosition=function (useTransition) {
		}
		this._controller.appendChild(this._move_right);
		this._move_left=document.createElement('div');
		this._move_left__img=document.createElement('img');
		this._move_left__img.className='ggskin ggskin_button';
		this._move_left__img.setAttribute('src',basePath + 'images/move_left.png');
		this._move_left__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._move_left__img.className='ggskin ggskin_button';
		this._move_left__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._move_left__img);
		this._move_left.appendChild(this._move_left__img);
		this._move_left.ggId="move_left";
		this._move_left.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._move_left.ggVisible=true;
		this._move_left.className='ggskin ggskin_button ';
		this._move_left.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 37px;';
		hs+='left : 170px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : 3px;';
		hs+='visibility : inherit;';
		hs+='width : 37px;';
		hs+='pointer-events:auto;';
		this._move_left.setAttribute('style',hs);
		this._move_left.style[domTransform + 'Origin']='50% 50%';
		me._move_left.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		me._move_left.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.player.getCurrentNode();
		}
		this._move_left.onmouseover=function (e) {
			me.elementMouseOver['move_left']=true;
		}
		this._move_left.onmouseout=function (e) {
			me.elementMouseDown['move_left']=false;
			me.elementMouseOver['move_left']=false;
		}
		this._move_left.onmousedown=function (e) {
			me.elementMouseDown['move_left']=true;
		}
		this._move_left.onmouseup=function (e) {
			me.elementMouseDown['move_left']=false;
		}
		this._move_left.ontouchend=function (e) {
			me.elementMouseDown['move_left']=false;
			me.elementMouseOver['move_left']=false;
		}
		me._move_left.ggCurrentLogicStateAlpha = -1;
		this._move_left.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['move_left'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._move_left.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._move_left.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._move_left.style[domTransition]='opacity none, visibility none';
				if (me._move_left.ggCurrentLogicStateAlpha == 0) {
					me._move_left.style.visibility=me._move_left.ggVisible?'inherit':'hidden';
					me._move_left.style.opacity=1;
				}
				else {
					me._move_left.style.visibility=me._move_left.ggVisible?'inherit':'hidden';
					me._move_left.style.opacity=0.7;
				}
			}
		}
		this._move_left.ggUpdatePosition=function (useTransition) {
		}
		this._controller.appendChild(this._move_left);
		this._move_up=document.createElement('div');
		this._move_up__img=document.createElement('img');
		this._move_up__img.className='ggskin ggskin_button';
		this._move_up__img.setAttribute('src',basePath + 'images/move_up.png');
		this._move_up__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._move_up__img.className='ggskin ggskin_button';
		this._move_up__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._move_up__img);
		this._move_up.appendChild(this._move_up__img);
		this._move_up.ggId="move_up";
		this._move_up.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._move_up.ggVisible=true;
		this._move_up.className='ggskin ggskin_button ';
		this._move_up.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 37px;';
		hs+='left : 128px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : 3px;';
		hs+='visibility : inherit;';
		hs+='width : 37px;';
		hs+='pointer-events:auto;';
		this._move_up.setAttribute('style',hs);
		this._move_up.style[domTransform + 'Origin']='50% 50%';
		me._move_up.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		me._move_up.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.player.getCurrentNode();
		}
		this._move_up.onmouseover=function (e) {
			me.elementMouseOver['move_up']=true;
		}
		this._move_up.onmouseout=function (e) {
			me.elementMouseDown['move_up']=false;
			me.elementMouseOver['move_up']=false;
		}
		this._move_up.onmousedown=function (e) {
			me.elementMouseDown['move_up']=true;
		}
		this._move_up.onmouseup=function (e) {
			me.elementMouseDown['move_up']=false;
		}
		this._move_up.ontouchend=function (e) {
			me.elementMouseDown['move_up']=false;
			me.elementMouseOver['move_up']=false;
		}
		me._move_up.ggCurrentLogicStateAlpha = -1;
		this._move_up.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['move_up'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._move_up.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._move_up.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._move_up.style[domTransition]='opacity none, visibility none';
				if (me._move_up.ggCurrentLogicStateAlpha == 0) {
					me._move_up.style.visibility=me._move_up.ggVisible?'inherit':'hidden';
					me._move_up.style.opacity=1;
				}
				else {
					me._move_up.style.visibility=me._move_up.ggVisible?'inherit':'hidden';
					me._move_up.style.opacity=0.7;
				}
			}
		}
		this._move_up.ggUpdatePosition=function (useTransition) {
		}
		this._controller.appendChild(this._move_up);
		this._move_down=document.createElement('div');
		this._move_down__img=document.createElement('img');
		this._move_down__img.className='ggskin ggskin_button';
		this._move_down__img.setAttribute('src',basePath + 'images/move_down.png');
		this._move_down__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._move_down__img.className='ggskin ggskin_button';
		this._move_down__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._move_down__img);
		this._move_down.appendChild(this._move_down__img);
		this._move_down.ggId="move_down";
		this._move_down.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._move_down.ggVisible=true;
		this._move_down.className='ggskin ggskin_button ';
		this._move_down.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 37px;';
		hs+='left : 86px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : 3px;';
		hs+='visibility : inherit;';
		hs+='width : 37px;';
		hs+='pointer-events:auto;';
		this._move_down.setAttribute('style',hs);
		this._move_down.style[domTransform + 'Origin']='50% 50%';
		me._move_down.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		me._move_down.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.player.getCurrentNode();
		}
		this._move_down.onmouseover=function (e) {
			me.elementMouseOver['move_down']=true;
		}
		this._move_down.onmouseout=function (e) {
			me.elementMouseDown['move_down']=false;
			me.elementMouseOver['move_down']=false;
		}
		this._move_down.onmousedown=function (e) {
			me.elementMouseDown['move_down']=true;
		}
		this._move_down.onmouseup=function (e) {
			me.elementMouseDown['move_down']=false;
		}
		this._move_down.ontouchend=function (e) {
			me.elementMouseDown['move_down']=false;
			me.elementMouseOver['move_down']=false;
		}
		me._move_down.ggCurrentLogicStateAlpha = -1;
		this._move_down.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['move_down'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._move_down.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._move_down.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._move_down.style[domTransition]='opacity none, visibility none';
				if (me._move_down.ggCurrentLogicStateAlpha == 0) {
					me._move_down.style.visibility=me._move_down.ggVisible?'inherit':'hidden';
					me._move_down.style.opacity=1;
				}
				else {
					me._move_down.style.visibility=me._move_down.ggVisible?'inherit':'hidden';
					me._move_down.style.opacity=0.7;
				}
			}
		}
		this._move_down.ggUpdatePosition=function (useTransition) {
		}
		this._controller.appendChild(this._move_down);
		this._zoom_out=document.createElement('div');
		this._zoom_out__img=document.createElement('img');
		this._zoom_out__img.className='ggskin ggskin_button';
		this._zoom_out__img.setAttribute('src',basePath + 'images/zoom_out.png');
		this._zoom_out__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._zoom_out__img.className='ggskin ggskin_button';
		this._zoom_out__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._zoom_out__img);
		this._zoom_out.appendChild(this._zoom_out__img);
		this._zoom_out.ggId="zoom_out";
		this._zoom_out.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._zoom_out.ggVisible=true;
		this._zoom_out.className='ggskin ggskin_button ';
		this._zoom_out.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 37px;';
		hs+='left : 44px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : 3px;';
		hs+='visibility : inherit;';
		hs+='width : 37px;';
		hs+='pointer-events:auto;';
		this._zoom_out.setAttribute('style',hs);
		this._zoom_out.style[domTransform + 'Origin']='50% 50%';
		me._zoom_out.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		me._zoom_out.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.player.getCurrentNode();
		}
		this._zoom_out.onmouseover=function (e) {
			me.elementMouseOver['zoom_out']=true;
		}
		this._zoom_out.onmouseout=function (e) {
			me.elementMouseDown['zoom_out']=false;
			me.elementMouseOver['zoom_out']=false;
		}
		this._zoom_out.onmousedown=function (e) {
			me.elementMouseDown['zoom_out']=true;
		}
		this._zoom_out.onmouseup=function (e) {
			me.elementMouseDown['zoom_out']=false;
		}
		this._zoom_out.ontouchend=function (e) {
			me.elementMouseDown['zoom_out']=false;
			me.elementMouseOver['zoom_out']=false;
		}
		me._zoom_out.ggCurrentLogicStateAlpha = -1;
		this._zoom_out.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['zoom_out'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._zoom_out.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._zoom_out.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._zoom_out.style[domTransition]='opacity none, visibility none';
				if (me._zoom_out.ggCurrentLogicStateAlpha == 0) {
					me._zoom_out.style.visibility=me._zoom_out.ggVisible?'inherit':'hidden';
					me._zoom_out.style.opacity=1;
				}
				else {
					me._zoom_out.style.visibility=me._zoom_out.ggVisible?'inherit':'hidden';
					me._zoom_out.style.opacity=0.7;
				}
			}
		}
		this._zoom_out.ggUpdatePosition=function (useTransition) {
		}
		this._controller.appendChild(this._zoom_out);
		this._zoom_in=document.createElement('div');
		this._zoom_in__img=document.createElement('img');
		this._zoom_in__img.className='ggskin ggskin_button';
		this._zoom_in__img.setAttribute('src',basePath + 'images/zoom_in.png');
		this._zoom_in__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._zoom_in__img.className='ggskin ggskin_button';
		this._zoom_in__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._zoom_in__img);
		this._zoom_in.appendChild(this._zoom_in__img);
		this._zoom_in.ggId="zoom_in";
		this._zoom_in.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._zoom_in.ggVisible=true;
		this._zoom_in.className='ggskin ggskin_button ';
		this._zoom_in.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 37px;';
		hs+='left : 2px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : 3px;';
		hs+='visibility : inherit;';
		hs+='width : 37px;';
		hs+='pointer-events:auto;';
		this._zoom_in.setAttribute('style',hs);
		this._zoom_in.style[domTransform + 'Origin']='50% 50%';
		me._zoom_in.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		me._zoom_in.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.player.getCurrentNode();
		}
		this._zoom_in.onmouseover=function (e) {
			me.elementMouseOver['zoom_in']=true;
		}
		this._zoom_in.onmouseout=function (e) {
			me.elementMouseDown['zoom_in']=false;
			me.elementMouseOver['zoom_in']=false;
		}
		this._zoom_in.onmousedown=function (e) {
			me.elementMouseDown['zoom_in']=true;
		}
		this._zoom_in.onmouseup=function (e) {
			me.elementMouseDown['zoom_in']=false;
		}
		this._zoom_in.ontouchend=function (e) {
			me.elementMouseDown['zoom_in']=false;
			me.elementMouseOver['zoom_in']=false;
		}
		me._zoom_in.ggCurrentLogicStateAlpha = -1;
		this._zoom_in.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['zoom_in'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._zoom_in.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._zoom_in.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._zoom_in.style[domTransition]='opacity none, visibility none';
				if (me._zoom_in.ggCurrentLogicStateAlpha == 0) {
					me._zoom_in.style.visibility=me._zoom_in.ggVisible?'inherit':'hidden';
					me._zoom_in.style.opacity=1;
				}
				else {
					me._zoom_in.style.visibility=me._zoom_in.ggVisible?'inherit':'hidden';
					me._zoom_in.style.opacity=0.7;
				}
			}
		}
		this._zoom_in.ggUpdatePosition=function (useTransition) {
		}
		this._controller.appendChild(this._zoom_in);
		this.divSkin.appendChild(this._controller);
		this._remove=document.createElement('div');
		this._remove__img=document.createElement('img');
		this._remove__img.className='ggskin ggskin_image';
		this._remove__img.setAttribute('src',basePath + 'images/remove.png');
		this._remove__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._remove__img.className='ggskin ggskin_image';
		this._remove__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._remove__img);
		this._remove.appendChild(this._remove__img);
		this._remove.ggId="remove";
		this._remove.ggLeft=-50;
		this._remove.ggTop=-98;
		this._remove.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._remove.ggVisible=true;
		this._remove.className='ggskin ggskin_image ';
		this._remove.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 39px;';
		hs+='left : -50px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : -98px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		this._remove.setAttribute('style',hs);
		this._remove.style[domTransform + 'Origin']='50% 100%';
		me._remove.ggIsActive=function() {
			return false;
		}
		me._remove.ggElementNodeId=function() {
			return me.player.getCurrentNode();
		}
		this._remove.onclick=function (e) {
			me._remove.style[domTransition]='none';
			me._remove.style.visibility='hidden';
			me._remove.ggVisible=false;
			me._add.style[domTransition]='none';
			me._add.style.visibility=(Number(me._add.style.opacity)>0||!me._add.style.opacity)?'inherit':'hidden';
			me._add.ggVisible=true;
			me.player.openNext("{node4}","$cur");
		}
		this._remove.onmouseover=function (e) {
			me.elementMouseOver['remove']=true;
		}
		this._remove.onmouseout=function (e) {
			me.elementMouseOver['remove']=false;
		}
		this._remove.ontouchend=function (e) {
			me.elementMouseOver['remove']=false;
		}
		me._remove.ggCurrentLogicStateVisible = -1;
		me._remove.ggCurrentLogicStateAlpha = -1;
		this._remove.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['remove'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._remove.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._remove.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._remove.style[domTransition]='opacity none, visibility none';
				if (me._remove.ggCurrentLogicStateAlpha == 0) {
					me._remove.style.visibility=me._remove.ggVisible?'inherit':'hidden';
					me._remove.style.opacity=1;
				}
				else {
					me._remove.style.visibility=me._remove.ggVisible?'inherit':'hidden';
					me._remove.style.opacity=0.7;
				}
			}
		}
		this._remove.ggUpdateConditionNodeChange=function () {
			var newLogicStateVisible;
			if (
				(me.player.getIsMobile() == true)
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._remove.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._remove.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._remove.style[domTransition]='opacity none, visibility none';
				if (me._remove.ggCurrentLogicStateVisible == 0) {
					me._remove.style.visibility="hidden";
					me._remove.ggVisible=false;
				}
				else {
					me._remove.style.visibility=(Number(me._remove.style.opacity)>0||!me._remove.style.opacity)?'inherit':'hidden';
					me._remove.ggVisible=true;
				}
			}
		}
		this._remove.ggUpdatePosition=function (useTransition) {
			if (useTransition==='undefined') {
				useTransition = false;
			}
			if (!useTransition) {
				this.style[domTransition]='none';
			}
			if (this.parentNode) {
				var w=this.parentNode.offsetWidth;
					this.style.left=(this.ggLeft - 0 + w/2) + 'px';
				var h=this.parentNode.offsetHeight;
					this.style.top=(this.ggTop - 0 + h) + 'px';
			}
		}
		this._remove.ggNodeChange=function () {
			me._remove.ggUpdateConditionNodeChange();
		}
		this.divSkin.appendChild(this._remove);
		this._add=document.createElement('div');
		this._add__img=document.createElement('img');
		this._add__img.className='ggskin ggskin_image';
		this._add__img.setAttribute('src',basePath + 'images/add.png');
		this._add__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._add__img.className='ggskin ggskin_image';
		this._add__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._add__img);
		this._add.appendChild(this._add__img);
		this._add.ggId="add";
		this._add.ggLeft=-50;
		this._add.ggTop=-101;
		this._add.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._add.ggVisible=false;
		this._add.className='ggskin ggskin_image ';
		this._add.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 46px;';
		hs+='left : -50px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : -101px;';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		this._add.setAttribute('style',hs);
		this._add.style[domTransform + 'Origin']='50% 100%';
		me._add.ggIsActive=function() {
			return false;
		}
		me._add.ggElementNodeId=function() {
			return me.player.getCurrentNode();
		}
		this._add.onclick=function (e) {
			me._add.style[domTransition]='none';
			me._add.style.visibility='hidden';
			me._add.ggVisible=false;
			me._remove.style[domTransition]='none';
			me._remove.style.visibility=(Number(me._remove.style.opacity)>0||!me._remove.style.opacity)?'inherit':'hidden';
			me._remove.ggVisible=true;
			me.player.openNext("{node3}","$cur");
		}
		this._add.onmouseover=function (e) {
			me.elementMouseOver['add']=true;
		}
		this._add.onmouseout=function (e) {
			me.elementMouseOver['add']=false;
		}
		this._add.ontouchend=function (e) {
			me.elementMouseOver['add']=false;
		}
		me._add.ggCurrentLogicStateAlpha = -1;
		this._add.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['add'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._add.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._add.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._add.style[domTransition]='opacity none, visibility none';
				if (me._add.ggCurrentLogicStateAlpha == 0) {
					me._add.style.visibility=me._add.ggVisible?'inherit':'hidden';
					me._add.style.opacity=1;
				}
				else {
					me._add.style.visibility=me._add.ggVisible?'inherit':'hidden';
					me._add.style.opacity=0.7;
				}
			}
		}
		this._add.ggUpdatePosition=function (useTransition) {
			if (useTransition==='undefined') {
				useTransition = false;
			}
			if (!useTransition) {
				this.style[domTransition]='none';
			}
			if (this.parentNode) {
				var w=this.parentNode.offsetWidth;
					this.style.left=(this.ggLeft - 0 + w/2) + 'px';
				var h=this.parentNode.offsetHeight;
					this.style.top=(this.ggTop - 0 + h) + 'px';
			}
		}
		this.divSkin.appendChild(this._add);
		this._remove_mob=document.createElement('div');
		this._remove_mob__img=document.createElement('img');
		this._remove_mob__img.className='ggskin ggskin_image';
		this._remove_mob__img.setAttribute('src',basePath + 'images/remove_mob.png');
		this._remove_mob__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._remove_mob__img.className='ggskin ggskin_image';
		this._remove_mob__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._remove_mob__img);
		this._remove_mob.appendChild(this._remove_mob__img);
		this._remove_mob.ggId="remove_mob";
		this._remove_mob.ggTop=-48;
		this._remove_mob.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._remove_mob.ggVisible=false;
		this._remove_mob.className='ggskin ggskin_image ';
		this._remove_mob.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 39px;';
		hs+='left : 5px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : -48px;';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		this._remove_mob.setAttribute('style',hs);
		this._remove_mob.style[domTransform + 'Origin']='50% 100%';
		me._remove_mob.ggIsActive=function() {
			return false;
		}
		me._remove_mob.ggElementNodeId=function() {
			return me.player.getCurrentNode();
		}
		this._remove_mob.onclick=function (e) {
			me._remove_mob.style[domTransition]='none';
			me._remove_mob.style.visibility='hidden';
			me._remove_mob.ggVisible=false;
			me._add_mob.style[domTransition]='none';
			me._add_mob.style.visibility=(Number(me._add_mob.style.opacity)>0||!me._add_mob.style.opacity)?'inherit':'hidden';
			me._add_mob.ggVisible=true;
			me.player.openNext("{node4}","$cur");
		}
		this._remove_mob.onmouseover=function (e) {
			me.elementMouseOver['remove_mob']=true;
		}
		this._remove_mob.onmouseout=function (e) {
			me.elementMouseOver['remove_mob']=false;
		}
		this._remove_mob.ontouchend=function (e) {
			me.elementMouseOver['remove_mob']=false;
		}
		me._remove_mob.ggCurrentLogicStateVisible = -1;
		me._remove_mob.ggCurrentLogicStateAlpha = -1;
		this._remove_mob.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['remove_mob'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._remove_mob.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._remove_mob.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._remove_mob.style[domTransition]='opacity none, visibility none';
				if (me._remove_mob.ggCurrentLogicStateAlpha == 0) {
					me._remove_mob.style.visibility=me._remove_mob.ggVisible?'inherit':'hidden';
					me._remove_mob.style.opacity=1;
				}
				else {
					me._remove_mob.style.visibility=me._remove_mob.ggVisible?'inherit':'hidden';
					me._remove_mob.style.opacity=0.7;
				}
			}
		}
		this._remove_mob.ggUpdateConditionNodeChange=function () {
			var newLogicStateVisible;
			if (
				(me.player.getIsMobile() == true)
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._remove_mob.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._remove_mob.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._remove_mob.style[domTransition]='opacity none, visibility none';
				if (me._remove_mob.ggCurrentLogicStateVisible == 0) {
					me._remove_mob.style.visibility=(Number(me._remove_mob.style.opacity)>0||!me._remove_mob.style.opacity)?'inherit':'hidden';
					me._remove_mob.ggVisible=true;
				}
				else {
					me._remove_mob.style.visibility="hidden";
					me._remove_mob.ggVisible=false;
				}
			}
		}
		this._remove_mob.ggUpdatePosition=function (useTransition) {
			if (useTransition==='undefined') {
				useTransition = false;
			}
			if (!useTransition) {
				this.style[domTransition]='none';
			}
			if (this.parentNode) {
				var h=this.parentNode.offsetHeight;
					this.style.top=(this.ggTop - 0 + h) + 'px';
			}
		}
		this._remove_mob.ggNodeChange=function () {
			me._remove_mob.ggUpdateConditionNodeChange();
		}
		this.divSkin.appendChild(this._remove_mob);
		this._add_mob=document.createElement('div');
		this._add_mob__img=document.createElement('img');
		this._add_mob__img.className='ggskin ggskin_image';
		this._add_mob__img.setAttribute('src',basePath + 'images/add_mob.png');
		this._add_mob__img.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;');
		this._add_mob__img.className='ggskin ggskin_image';
		this._add_mob__img['ondragstart']=function() { return false; };
		me.player.checkLoaded.push(this._add_mob__img);
		this._add_mob.appendChild(this._add_mob__img);
		this._add_mob.ggId="add_mob";
		this._add_mob.ggTop=-52;
		this._add_mob.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		this._add_mob.ggVisible=false;
		this._add_mob.className='ggskin ggskin_image ';
		this._add_mob.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 46px;';
		hs+='left : 5px;';
		hs+='opacity : 0.7;';
		hs+='position : absolute;';
		hs+='top : -52px;';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		this._add_mob.setAttribute('style',hs);
		this._add_mob.style[domTransform + 'Origin']='50% 100%';
		me._add_mob.ggIsActive=function() {
			return false;
		}
		me._add_mob.ggElementNodeId=function() {
			return me.player.getCurrentNode();
		}
		this._add_mob.onclick=function (e) {
			me._add_mob.style[domTransition]='none';
			me._add_mob.style.visibility='hidden';
			me._add_mob.ggVisible=false;
			me._remove_mob.style[domTransition]='none';
			me._remove_mob.style.visibility=(Number(me._remove_mob.style.opacity)>0||!me._remove_mob.style.opacity)?'inherit':'hidden';
			me._remove_mob.ggVisible=true;
			me.player.openNext("{node3}","$cur");
		}
		this._add_mob.onmouseover=function (e) {
			me.elementMouseOver['add_mob']=true;
		}
		this._add_mob.onmouseout=function (e) {
			me.elementMouseOver['add_mob']=false;
		}
		this._add_mob.ontouchend=function (e) {
			me.elementMouseOver['add_mob']=false;
		}
		me._add_mob.ggCurrentLogicStateAlpha = -1;
		this._add_mob.ggUpdateConditionTimer=function () {
			var newLogicStateAlpha;
			if (
				(me.elementMouseOver['add_mob'] == true)
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._add_mob.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._add_mob.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._add_mob.style[domTransition]='opacity none, visibility none';
				if (me._add_mob.ggCurrentLogicStateAlpha == 0) {
					me._add_mob.style.visibility=me._add_mob.ggVisible?'inherit':'hidden';
					me._add_mob.style.opacity=1;
				}
				else {
					me._add_mob.style.visibility=me._add_mob.ggVisible?'inherit':'hidden';
					me._add_mob.style.opacity=0.7;
				}
			}
		}
		this._add_mob.ggUpdatePosition=function (useTransition) {
			if (useTransition==='undefined') {
				useTransition = false;
			}
			if (!useTransition) {
				this.style[domTransition]='none';
			}
			if (this.parentNode) {
				var h=this.parentNode.offsetHeight;
					this.style.top=(this.ggTop - 0 + h) + 'px';
			}
		}
		this.divSkin.appendChild(this._add_mob);
		this.divSkin.ggUpdateSize=function(w,h) {
			me.updateSize(me.divSkin);
		}
		this.divSkin.ggViewerInit=function() {
		}
		this.divSkin.ggLoaded=function() {
		}
		this.divSkin.ggReLoaded=function() {
		}
		this.divSkin.ggLoadedLevels=function() {
		}
		this.divSkin.ggReLoadedLevels=function() {
		}
		this.divSkin.ggEnterFullscreen=function() {
		}
		this.divSkin.ggExitFullscreen=function() {
		}
		this.skinTimerEvent();
	};
	this.hotspotProxyClick=function(id) {
	}
	this.hotspotProxyOver=function(id) {
	}
	this.hotspotProxyOut=function(id) {
	}
	this.changeActiveNode=function(id) {
		me.ggUserdata=me.player.userdata;
		me._rectangle_3.ggNodeChange();
		me._controller.ggNodeChange();
		me._remove.ggNodeChange();
		me._remove_mob.ggNodeChange();
	}
	this.skinTimerEvent=function() {
		setTimeout(function() { me.skinTimerEvent(); }, 10);
		me.ggCurrentTime=new Date().getTime();
		if (me.elementMouseOver['image_2']) {
		}
		me._image_2.ggUpdateConditionTimer();
		if (me.elementMouseOver['image_3']) {
		}
		me._image_3.ggUpdateConditionTimer();
		if (me.elementMouseDown['move_right']) {
			me.player.changePanLog(-1.5,true);
		}
		if (me.elementMouseOver['move_right']) {
		}
		me._move_right.ggUpdateConditionTimer();
		if (me.elementMouseDown['move_left']) {
			me.player.changePanLog(1.5,true);
		}
		if (me.elementMouseOver['move_left']) {
		}
		me._move_left.ggUpdateConditionTimer();
		if (me.elementMouseDown['move_up']) {
			me.player.changeTiltLog(1,true);
		}
		if (me.elementMouseOver['move_up']) {
		}
		me._move_up.ggUpdateConditionTimer();
		if (me.elementMouseDown['move_down']) {
			me.player.changeTiltLog(-1,true);
		}
		if (me.elementMouseOver['move_down']) {
		}
		me._move_down.ggUpdateConditionTimer();
		if (me.elementMouseDown['zoom_out']) {
			me.player.changeFovLog(1,true);
		}
		if (me.elementMouseOver['zoom_out']) {
		}
		me._zoom_out.ggUpdateConditionTimer();
		if (me.elementMouseDown['zoom_in']) {
			me.player.changeFovLog(-1,true);
		}
		if (me.elementMouseOver['zoom_in']) {
		}
		me._zoom_in.ggUpdateConditionTimer();
		if (me.elementMouseOver['remove']) {
		}
		me._remove.ggUpdateConditionTimer();
		if (me.elementMouseOver['add']) {
		}
		me._add.ggUpdateConditionTimer();
		if (me.elementMouseOver['remove_mob']) {
		}
		me._remove_mob.ggUpdateConditionTimer();
		if (me.elementMouseOver['add_mob']) {
		}
		me._add_mob.ggUpdateConditionTimer();
	};
	this.addSkin();
};