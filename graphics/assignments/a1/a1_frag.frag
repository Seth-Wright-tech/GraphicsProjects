#version 330 core

uniform vec2 iResolution;               /* screen resolution, value passed from CPU */
uniform float iTime;                    /* current time, value passed from CPU */
uniform int iFrame;                     /* current frame, value passed from CPU */
in vec2 fragCoord;                      /* fragment shader input: fragment coordinates, valued passed from vertex shader */
out vec4 fragColor;                     /* fragment shader output: fragment color, value passed to pixel processing for screen display */

const float M_PI = 3.1415926535;                        /* const value for PI */
const vec3 BG_COLOR = vec3(34, 34, 34) / 255.;       /* const value for background color */

//// This function converts from Polar Coordinates to Cartesian coordinates

vec2 polar2cart(float angle, float length)
{
    return vec2(cos(angle) * length, sin(angle) * length);
}

//// This is a sample function showing you how to check if a point is inside a triangle

bool inTriangle(vec2 p, vec2 p1, vec2 p2, vec2 p3)
{
    if(dot(cross(vec3(p2 - p1, 0), vec3(p - p1, 0)), cross(vec3(p2 - p1, 0), vec3(p3 - p1, 0))) >= 0. &&
        dot(cross(vec3(p3 - p2, 0), vec3(p - p2, 0)), cross(vec3(p3 - p2, 0), vec3(p1 - p2, 0))) >= 0. &&
        dot(cross(vec3(p1 - p3, 0), vec3(p - p3, 0)), cross(vec3(p1 - p3, 0), vec3(p2 - p3, 0))) >= 0.){
        return true;
    }
    return false;
}

//// This is a sample function showing you how to draw a rotated triangle 
//// Time is specified with iTime

vec3 drawTriangle(vec2 pos, vec2 center, vec3 color)
{
    vec2 p1 = polar2cart(iTime * 2, 60.) + center;
    vec2 p2 = polar2cart(iTime * 2 + 2. * M_PI / 3., 60.) + center;
    vec2 p3 = polar2cart(iTime * 2 + 4. * M_PI / 3., 60.) + center;
    if(inTriangle(pos, p1, p2, p3)){
        return color;
    }
    return vec3(0);
}


/////////////////////////////////////////////////////
//// Step 1 Function: Inside Circle
//// In this function, you will implement a function to checks if a point is inside a circle
//// The inputs include the point position, the circle's center and radius
//// The output is a bool indicating if the point is inside the circle (true) or not (false)
/////////////////////////////////////////////////////
//// Implementation hint: use dot(v,v) to calculate the squared length of a vector v
/////////////////////////////////////////////////////

bool inCircle(vec2 pos, vec2 center, float radius)
{
    /* your implementation starts */
    
        vec2 diff = pos - center;
        float dist = dot(diff, diff);
        if (dist <= radius * radius) {
            return true;   
        }
	
    /* your implementation ends */
    
    return false;
}

//// This function calls the inCircle function you implemented above and returns the color of the circle
//// If the point is outside the circle, it returns a zero vector by default
vec3 drawCircle(vec2 pos, vec2 center, float radius, vec3 color)
{
    if(inCircle(pos, center, radius)){
        return color;
    }
    return vec3(0);
}

/////////////////////////////////////////////////////
//// Step 2 Function: Inside Rectangle
//// In this function, you will implement a function to checks if a point is inside a rectangle
//// The inputs include the point position, the left bottom corner and the right top corner of the rectangle
//// The output is a bool indicating if the point is inside the rectangle (true) or not (false)
/////////////////////////////////////////////////////
//// Implementation hint: use .x and .y to access the x and y components of a vec2 variable
/////////////////////////////////////////////////////

bool inRectangle(vec2 pos, vec2 leftBottom, vec2 rightTop)
{
    /* your implementation starts */
    
        if (pos.x >= leftBottom.x && pos.x <= rightTop.x && pos.y >= leftBottom.y && pos.y <= rightTop.y) {
            return true;   
        }

    /* your implementation ends */
    
    return false;
}

//// This function calls the inRectangle function you implemented above and returns the color of the rectangle
//// If the point is outside the rectangle, it returns a zero vector by default

vec3 drawRectangle(vec2 pos, vec2 leftBottom, vec2 rightTop, vec3 color)
{
    if(inRectangle(pos,leftBottom,rightTop)){
        return color;
    }
    return vec3(0);
}

//// this is my own function to draw letters

// D = left bar + half circle
vec3 drawD(vec2 pos, vec2 center, vec3 color) {
    vec3 d = vec3(0);
    d += drawRectangle(pos, center + vec2(-30, -60), center + vec2(-20, 60), color);
    vec3 circ = drawCircle(pos, center, 60.0, color);
    if (pos.x < center.x) circ = vec3(0.0); // only right half
    d += circ;
    return d;
}

// E = left bar + 3 horizontals
vec3 drawE(vec2 pos, vec2 center, vec3 color) {
    vec3 e = vec3(0);
    e += drawRectangle(pos, center + vec2(-30, -60), center + vec2(-20, 60), color);
    e += drawRectangle(pos, center + vec2(-30, 50), center + vec2(30, 60), color);
    e += drawRectangle(pos, center + vec2(-30, -5), center + vec2(15, 5), color);
    e += drawRectangle(pos, center + vec2(-30, -60), center + vec2(30, -50), color);
    return e;
}

// C = left bar + top + bottom
vec3 drawC(vec2 pos, vec2 center, vec3 color) {
    vec3 c = vec3(0);
    c += drawRectangle(pos, center + vec2(-30, -60), center + vec2(-20, 60), color);
    c += drawRectangle(pos, center + vec2(-30, 50), center + vec2(30, 60), color);
    c += drawRectangle(pos, center + vec2(-30, -60), center + vec2(30, -50), color);
    return c;
}

// I = vertical bar
vec3 drawI(vec2 pos, vec2 center, vec3 color) {
    return drawRectangle(pos, center + vec2(-5, -60), center + vec2(5, 60), color);
}

//// This function draws objects on the canvas by specifying a fragColor for each fragCoord

void mainImage(in vec2 fragCoord, out vec4 fragColor)
{
    //// Get the window center
    vec2 center = vec2(iResolution / 2.);

    //// By default we draw an animated triangle 
    vec3 fragOutput = drawTriangle(fragCoord, center, vec3(1.0));
    
    //// Step 1: Uncomment this line to draw a circle
    fragOutput = drawCircle(fragCoord, center, 250, vec3(1.0));

    
    //// Step 2: Uncomment this line to draw a rectangle 
    fragOutput = drawRectangle(fragCoord, center - vec2(500, 50), center + vec2(500, 50), vec3(1.0));


    //// Step 3: Uncomment this line to draw an animated circle with a temporally varying radius controlled by a sine function
    fragOutput = drawCircle(fragCoord, center, 150 + 50. * sin(iTime * 10), vec3(1.0));

    //// Step 4: Uncomment this line to draw a union of the rectangle and the animated circle you have drawn previously
    fragOutput = drawRectangle(fragCoord, center - vec2(500, 50), center + vec2(500, 50), vec3(1.0)) + drawCircle(fragCoord, center, 150 + 50. * sin(iTime * 10), vec3(1.0));

    fragOutput = drawD(fragCoord, center + vec2(-380, 270), vec3(1.0)) 
               + drawE(fragCoord, center + vec2(-230, 270), vec3(1.0)) 
               + drawC(fragCoord, center + vec2(-80, 270), vec3(1.0)) 
               + drawI(fragCoord, center + vec2(70, 270), vec3(1.0)) 
               + drawD(fragCoord, center + vec2(220, 270), vec3(1.0))
                + drawE(fragCoord, center + vec2(370, 270), vec3(1.0))
                + drawCircle(fragCoord, center + vec2(0, -100), 200, vec3(0.1, 0.1, 0.1) / 255.)
                + drawCircle(fragCoord, center + vec2(0, -70), 90, vec3(0.0, 5.0, 71.0) / 255.)
                + drawTriangle(fragCoord, center + vec2(0, -70), vec3(6.0, 20.0, 194.0) / 255.);

    //// Set the fragment color to be the background color if it is zero
    if(fragOutput == vec3(0)){
        fragColor = vec4(BG_COLOR, 1.0);
    }
    //// Otherwise set the fragment color to be the color calculated in fragOutput
    else{
        fragColor = vec4(fragOutput, 1.0);
    }

    //// Step 5: Implement your customized scene by modifying the mainImage function
    //// Try to leverage what you have learned from Step 1 to 4 to define the shape and color of a new object in the fragment shader
    //// Notice how we put multiple objects together by adding their color values
}

void main()
{
    mainImage(fragCoord, fragColor);
}