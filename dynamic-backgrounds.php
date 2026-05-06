<?php
/*
 * Plugin Name: Dynamic Backgrounds
 * Version:     0.0.1
 * Author:      Kyle Bignell
 * Author URI:  https://kylebignell.co.uk
 */

function add_dynamic_backgrounds_resources() {
    wp_enqueue_script('shader-web-background', 'https://xemantic.github.io/shader-web-background/dist/shader-web-background.min.js');
    wp_enqueue_style('dynamic-backgrounds', plugins_url( 'backgrounds/plasma/plasma.css', __FILE__ ));
    wp_enqueue_script('dynamic-backgrounds-shader-feedback', plugins_url( 'backgrounds/plasma/shaders/feedback.js', __FILE__ ));
    wp_enqueue_script('dynamic-backgrounds-shader-image', plugins_url( 'backgrounds/plasma/shaders/image.js', __FILE__ ));
    wp_enqueue_script('dynamic-backgrounds-constants', plugins_url( 'backgrounds/plasma/constants.js', __FILE__ ));
    wp_enqueue_script('dynamic-backgrounds-logic', plugins_url( 'backgrounds/plasma/logic.js', __FILE__ ));


    //   <script type="x-shader/x-fragment" id="feedback">
    //   <script type="x-shader/x-fragment" id="image">


}
add_action('wp_enqueue_scripts', 'add_dynamic_backgrounds_resources');

// function convert_dynamic_backgrounds_shaders($tag, $handle) {
// 	if (str_contains($handle, 'dynamic-backgrounds-shader')) {
//         $pieces = explode('-', $handle);
// 		$tag = str_replace('<script ', '<script type="x-shader/x-fragment" id="' . end($pieces) . '" ', $tag);
// 	}

// 	return $tag;
// }
// add_filter('script_loader_tag', 'convert_dynamic_backgrounds_shaders', 10, 2);
?>