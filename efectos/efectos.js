"use strict";

const background= document.getElementById("background");

let scrollPass= false;
function scrollBackground(){
	const scrollActionMax= document.documentElement.scrollHeight - window.innerHeight;
	const scrollActionCur= window.scrollY;
	if( scrollActionMax<=0 ) return;
	let scrollAction= scrollActionCur/scrollActionMax;
	if( scrollAction<0 ){ scrollAction= 0; }
	if( scrollAction>1 ){ scrollAction= 1; }
	console.log(scrollAction);
	background.style.filter= "brightness("+(1.05-scrollAction)+") opacity("+(0.25+scrollAction)+") sepia("+scrollAction+") saturate("+(scrollAction*5)+")";
	background.style.backgroundSize= ""+scrollAction+"% !important";
	scrollPass= false;
}
window.addEventListener("scroll",function(){
	if( !scrollPass ){
		window.requestAnimationFrame(scrollBackground);
		scrollPass= true;
	}
});