document.addEventListener("DOMContentLoaded", function () {
    particlesJS("particles-js", {
        particles: {
            number: {
                value: 18,
                density: {
                    enable: true,
                    value_area: 900
                }
            },
            shape: {
                type: "image",
                image: {
                    src: "images/basketball.png",
                    width: 200,
                    height: 200
                }
            },
            size: {
                value: 28,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 300,
                opacity: 0
            },
            move: {
                enable: true,
                speed: 3.5,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "bounce",
                bounce: true,
                attract: {
                    enable: false
                }
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: false,
                    mode: "repulse"
                },
                onclick: {
                    enable: false
                },
                resize: true
            },
            modes: {
                repulse: {
                    distance: 80,
                    duration: 0.4
                }
            }
        },
        retina_detect: true
    });

    // particles.js has no rotation support for image-shaped particles, so
    // patch the particle draw method to spin each basketball, and patch the
    // built-in collision handler to give both balls a fresh spin on impact.
    var pJS = window.pJSDom[window.pJSDom.length - 1].pJS;

    pJS.fn.particle.prototype.draw = function () {
        var p = this;

        if (p.spin === undefined) {
            p.rotation = Math.random() * Math.PI * 2;
            p.spin = (Math.random() - 0.5) * 0.08;
        }
        p.rotation += p.spin;

        var radius = p.radius_bubble !== undefined ? p.radius_bubble : p.radius;
        var imgObj = pJS.tmp.img_type === "svg" ? p.img.obj : pJS.tmp.img_obj;
        if (!imgObj) return;

        var ctx = pJS.canvas.ctx;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.drawImage(imgObj, -radius, -radius, radius * 2, (radius * 2) / p.img.ratio);
        ctx.restore();
    };

    var originalBounce = pJS.fn.interact.bounceParticles;
    pJS.fn.interact.bounceParticles = function (p1, p2) {
        var dx = p1.x - p2.x;
        var dy = p1.y - p2.y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist <= p1.radius + p2.radius) {
            p1.spin = (Math.random() - 0.5) * 0.16;
            p2.spin = (Math.random() - 0.5) * 0.16;
        }

        originalBounce(p1, p2);
    };
});
