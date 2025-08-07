This directory contains two versions of the amCharts Radial Gauge symbol for PI Vision.

## amCharts Radial Gauge (amCharts v3)

This is the original version of the symbol, which uses the amCharts v3 library. The files for this version are:
- `sym-amcharts-RadialGauge.js`
- `sym-amcharts-RadialGauge-config.html`
- `sym-amcharts-RadialGauge-template.html`
- `amcharts-radialgauge.png`

### Installation

Follow these simple instructions to install this custom symbol; the overall process should only take a minutes.

1. In Windows Explorer, navigate to the "PIPC\PIVision" installation folder on your PI Vision server; typically, it's located in "C:\Program Files\PIPC\PIVision"

2. From within the folder named "PIVision", navigate to the "\Scripts\app\editor\symbols" sub-folder.  

3. Within the folder named "symbols", if there is not already a folder called "ext", create a folder called "ext".  

4. If this a symbol that uses the amCharts library (if so, the symbol will contain "amcharts" in the name), download the amcharts JavaScript Charts library zip file from https://www.amcharts.com/download/.  Now that the "ext" folder exists, or already exits, extract the contents of the .ZIP file that you just downloaded into the "ext" folder.  The "ext" folder should now contain folders for "images", "lang", "patterns", "plugins", and "themes", and you should have just pasted in the following .js files: amcharts.js, funnel.js, gauge.js, pie.js, radar.js, serial.js, and xy.js.

5. Now that the "ext" folder exists, or already exits, open it, and paste into the "ext" folder the `sym-amcharts-RadialGauge.js`, `sym-amcharts-RadialGauge-config.html`, and `sym-amcharts-RadialGauge-template.html` files.

6. Within the folder named "ext", if there is not already a folder called "Icons", create a folder called "Icons".  

7. Now that the "Icons" folder exists, or already exits, open it, and paste into the "Icons" folder the `amcharts-radialgauge.png` image file.

The next time you open a web browser and navigate to PI Vision and create a new PI Vision display, you will see this new symbol appear in the top-left-hand corner of the PI Vision display editor.

## amCharts Radial Gauge (amCharts v5)

This is the new version of the symbol, which uses the amCharts v5 library. It has been rewritten to use the latest version of the amCharts library, which offers better performance and more features. The files for this version are:
- `sym-amcharts-RadialGauge-v5.js`
- `sym-amcharts-RadialGauge-config.html`
- `sym-amcharts-RadialGauge-template.html`
- `amcharts-radialgauge.png`

### Installation

The amCharts v5 library is loaded from a CDN, so you do not need to download and install it separately.

1. In Windows Explorer, navigate to the "PIPC\PIVision" installation folder on your PI Vision server; typically, it's located in "C:\Program Files\PIPC\PIVision"

2. From within the folder named "PIVision", navigate to the "\Scripts\app\editor\symbols" sub-folder.

3. Within the folder named "symbols", if there is not already a folder called "ext", create a folder called "ext".

4. Copy the following files into the "ext" folder:
    - `sym-amcharts-RadialGauge-v5.js`
    - `sym-amcharts-RadialGauge-config.html`
    - `sym-amcharts-RadialGauge-template.html`

5. Within the folder named "ext", if there is not already a folder called "Icons", create a folder called "Icons".

6. Copy the `amcharts-radialgauge.png` file into the "Icons" folder.

7. In your PI Vision `index.html` file, add the following script tags to the `<head>` section to include the amCharts v5 libraries:

```html
<script src="https://cdn.amcharts.com/lib/5/index.js"></script>
<script src="https://cdn.amcharts.com/lib/5/xy.js"></script>
<script src="https://cdn.amcharts.com/lib/5/radar.js"></script>
<script src="https://cdn.amcharts.com/lib/5/themes/Animated.js"></script>
```

The next time you open a web browser and navigate to PI Vision and create a new PI Vision display, you will see this new symbol appear in the top-left-hand corner of the PI Vision display editor.