import * as THREE from 'three';

let camera, scene, renderer;

let cube;
let cone;
let circulo;
let ring;

var criaCubo = function(){
    const geometry = new THREE.BoxGeometry( 2, 2, 2 );
    const material = new THREE.MeshBasicMaterial( { color: 0x0000ff } );
    cube = new THREE.Mesh( geometry, material );
    scene.add( cube );
}

var criaCone = function(){
    const geometry = new THREE.ConeGeometry( 2, 2, 8 );
    const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
    cone = new THREE.Mesh( geometry, material );
    scene.add( cone );
}

var criaCirculo = function(){
    const geometry = new THREE.CircleGeometry( 1, 100 );
    const material = new THREE.MeshBasicMaterial( { color: 0x00aaaa } );
    circulo = new THREE.Mesh( geometry, material );
    scene.add( circulo );
}

var criaRing = function(){
    const geometry = new THREE.RingGeometry( 2, 3, 18 );
    const material = new THREE.MeshBasicMaterial( { color: 0xffffff } );
    ring = new THREE.Mesh( geometry, material );
    scene.add( ring );
}

export function init() {

    camera = new THREE.PerspectiveCamera( 70, window.innerWidth / window.innerHeight, 0.1, 100 );
   // camera.position.z = -20;
    
    //cria o mundo
    scene = new THREE.Scene();
    
    renderer = new THREE.WebGLRenderer( );
    renderer.setSize( window.innerWidth, window.innerHeight );

    criaCubo();
    criaCone();
    criaCirculo();
    criaRing();

    cone.position.set(3.5, 2, 0);

    circulo.position.set(-4, -1, 0);

    ring.position.set(-4, -1, 0);

    camera.position.z = 5;
    //necessário se queremos fazer algo com animação
    //renderer.setAnimationLoop( animate );
    
    document.body.appendChild( renderer.domElement );

    renderer.render( scene, camera );


    window.addEventListener( 'resize', onWindowResize );

}

function onWindowResize() {

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize( window.innerWidth, window.innerHeight );

}
