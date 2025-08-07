(function (CS) {
    'use strict';

    var myCustomSymbolDefinition = {
        typeName: 'amCharts-RadialGauge-v5',
        displayName: 'amCharts Radial Gauge (v5)',
        datasourceBehavior: CS.Extensibility.Enums.DatasourceBehaviors.Single,
        iconUrl: '/Scripts/app/editor/symbols/ext/Icons/amcharts-radialgauge.png',
        visObjectType: symbolVis,
        getDefaultConfig: function () {
            return {
                DataShape: 'Gauge',
                Height: 300,
                Width: 300,
                showValueCheckboxValue: true,
                showTitleCheckboxValue: true,
                gaugeMinimum: 0,
                gaugeZone1Maximum: 67,
                gaugeZone2Maximum: 134,
                gaugeZone3Maximum: 160,
                gaugeZone4Maximum: 190,
                gaugeZone5Maximum: 200,
                gaugeInterval: 20,
                gaugeZone1Color: "#84b761",
                gaugeZone2Color: "#fdd400",
                gaugeZone3Color: "#cc4748",
                gaugeZone4Color: "#fdd400",
                gaugeZone5Color: "#84b761",
                gaugeAngle: 180
            };
        },
        configOptions: function () {
            return [{
                title: 'Format Symbol',
                mode: 'format'
            }];
        }
    };

    function symbolVis() { }
    CS.deriveVisualizationFromBase(symbolVis);
    symbolVis.prototype.init = function(scope, elem) {
        this.onDataUpdate = myCustomDataUpdateFunction;
        this.onConfigChange = myCustomConfigurationChangeFunction;

        var symbolContainerDiv = elem.find('#container')[0];
        var newUniqueIDString = "myCustomSymbol_" + Math.random().toString(36).substr(2, 16);
        symbolContainerDiv.id = newUniqueIDString;

        var root;
        var chart;
        var axis;
        var hand;
        var bands = [];
        var titleLabel;
        var valueLabel;

        function createChart() {
            // Create root element
            root = am5.Root.new(newUniqueIDString);

            // Set themes
            root.setThemes([
                am5themes_Animated.new(root)
            ]);

            // Create chart
            chart = root.container.children.push(am5radar.RadarChart.new(root, {
                panX: false,
                panY: false,
                startAngle: (-1 * scope.config.gaugeAngle / 2),
                endAngle: (1 * scope.config.gaugeAngle / 2),
                innerRadius: am5.percent(80)
            }));

            // Create axis and its renderer
            var axisRenderer = am5radar.AxisRendererCircular.new(root, {
                innerRadius: -10
            });
            axisRenderer.labels.template.set("forceHidden", true);
            axisRenderer.grid.template.set("forceHidden", true);


            axis = chart.xAxes.push(am5xy.ValueAxis.new(root, {
                maxDeviation: 0,
                min: scope.config.gaugeMinimum,
                max: scope.config.gaugeZone5Maximum,
                strictMinMax: true,
                renderer: axisRenderer
            }));

            // Add clock hand
            var handDataItem = axis.makeDataItem({ value: 0 });
            hand = am5radar.ClockHand.new(root, {
                pinRadius: 10,
                radius: am5.percent(95),
                innerRadius: 30,
                bottomWidth: 5,
                topWidth: 1
            });
            handDataItem.set("bullet", am5xy.AxisBullet.new(root, {
                sprite: hand
            }));
            axis.createAxisRange(handDataItem);

             // Create bands
            var zoneDefs = [
                { max: 'gaugeZone1Maximum', color: 'gaugeZone1Color' },
                { max: 'gaugeZone2Maximum', color: 'gaugeZone2Color' },
                { max: 'gaugeZone3Maximum', color: 'gaugeZone3Color' },
                { max: 'gaugeZone4Maximum', color: 'gaugeZone4Color' },
                { max: 'gaugeZone5Maximum', color: 'gaugeZone5Color' }
            ];

            var lastMax = scope.config.gaugeMinimum;
            for (var i = 0; i < zoneDefs.length; i++) {
                var zone = zoneDefs[i];
                var band = axis.createAxisRange(axis.makeDataItem({}));
                band.set("value", lastMax);
                band.set("endValue", scope.config[zone.max]);
                band.get("axisFill").setAll({
                    visible: true,
                    fill: am5.color(scope.config[zone.color]),
                    fillOpacity: 0.8,
                    innerRadius: am5.percent(90)
                });
                bands.push(band);
                lastMax = scope.config[zone.max];
            }

            // Add title label
            titleLabel = chart.children.push(am5.Label.new(root, {
                text: "",
                fontSize: 20,
                x: am5.percent(50),
                centerX: am5.percent(50),
                y: am5.percent(20),
                centerY: am5.percent(50),
                visible: scope.config.showTitleCheckboxValue
            }));
            titleLabel.id = "title";

            // Add value label
            valueLabel = chart.children.push(am5.Label.new(root, {
                text: "",
                fontSize: 30,
                x: am5.percent(50),
                centerX: am5.percent(50),
                y: am5.percent(80),
                centerY: am5.percent(50),
                visible: scope.config.showValueCheckboxValue
            }));
            valueLabel.id = "value";
        }

        function myCustomDataUpdateFunction(data) {
            if(data) {
                scope.value = parseFloat(data.Value.replace(",",""));
                scope.time = data.Time;
                if(data.Label) {
                    scope.label = data.Label;
                }

                if(!root) {
                    createChart();
                }

                hand.showValue(scope.value, 1000, am5.ease.out(am5.ease.cubic));

                if (scope.config.showTitleCheckboxValue) {
                    titleLabel.set("text", scope.label);
                }

                if (scope.config.showValueCheckboxValue) {
                     valueLabel.set("text", scope.value.toFixed(2));
                }
            }
        }

        function myCustomConfigurationChangeFunction(data) {
            if(root) {
                // Update chart angle
                if ( scope.config.gaugeAngle >= 1 ) {
					chart.set("startAngle", (-1 * scope.config.gaugeAngle / 2));
					chart.set("endAngle", (1 * scope.config.gaugeAngle / 2));
				}

                // Update bands
                var lastMax = scope.config.gaugeMinimum;
                var zoneDefs = [
                    { max: 'gaugeZone1Maximum', color: 'gaugeZone1Color' },
                    { max: 'gaugeZone2Maximum', color: 'gaugeZone2Color' },
                    { max: 'gaugeZone3Maximum', color: 'gaugeZone3Color' },
                    { max: 'gaugeZone4Maximum', color: 'gaugeZone4Color' },
                    { max: 'gaugeZone5Maximum', color: 'gaugeZone5Color' }
                ];

                for (var i = 0; i < bands.length; i++) {
                     var zone = zoneDefs[i];
                     var band = bands[i];
                     band.set("value", lastMax);
                     band.set("endValue", scope.config[zone.max]);
                     band.get("axisFill").set("fill", am5.color(scope.config[zone.color]));
                     lastMax = scope.config[zone.max];
                }

                axis.set("min", scope.config.gaugeMinimum);
                axis.set("max", scope.config.gaugeZone5Maximum);

                // Update labels
                titleLabel.set("visible", scope.config.showTitleCheckboxValue);
                valueLabel.set("visible", scope.config.showValueCheckboxValue);

                axis.processConfig();
            }
        }

        this.onDestroy = function() {
            if (root) {
                root.dispose();
            }
        };
    };

    CS.symbolCatalog.register(myCustomSymbolDefinition);

})(window.PIVisualization);
