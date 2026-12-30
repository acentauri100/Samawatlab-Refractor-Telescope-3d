// SamawatLab Refraktor R2. mm. Dudukan lensa di depan tabung. Masukkan tabung 24 mm. Enam pilot Ø2,5 pada PCD 94 untuk tap M3, tiga lubang radial Ø3,5.
difference(){
translate([0,0,-11.75]) cylinder(r=52,h=48.5,$fn=160,center=true);
translate([0,0,0]) cylinder(r=40,h=100,$fn=96,center=true);
translate([0,0,-25]) cylinder(r=45.225,h=26,$fn=160,center=true);
translate([0,0,8]) cylinder(r=42.225,h=13,$fn=160,center=true);
translate([40.70319397786862,23.499999999999996,7]) cylinder(r=1.25,h=13,$fn=36,center=true);
translate([2.87791997799628e-15,47,7]) cylinder(r=1.25,h=13,$fn=36,center=true);
translate([-40.70319397786862,23.499999999999996,7]) cylinder(r=1.25,h=13,$fn=36,center=true);
translate([-40.703193977868615,-23.500000000000004,7]) cylinder(r=1.25,h=13,$fn=36,center=true);
translate([-8.633759933988839e-15,-47,7]) cylinder(r=1.25,h=13,$fn=36,center=true);
translate([40.7031939778686,-23.50000000000002,7]) cylinder(r=1.25,h=13,$fn=36,center=true);
translate([2.9697684879323317e-15,48.5,-24]) rotate([0,90,90]) translate([0,0,0]) cylinder(r=1.75,h=15,$fn=36,center=true);
translate([-42.00223208354527,-24.250000000000007,-24]) rotate([0,90,210]) translate([0,0,0]) cylinder(r=1.75,h=15,$fn=36,center=true);
translate([42.00223208354526,-24.25000000000002,-24]) rotate([0,90,330]) translate([0,0,0]) cylinder(r=1.75,h=15,$fn=36,center=true);
}