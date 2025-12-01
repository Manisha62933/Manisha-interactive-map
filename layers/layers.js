var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_MostVisitedTouristPlaceinIndia_1 = new ol.format.GeoJSON();
var features_MostVisitedTouristPlaceinIndia_1 = format_MostVisitedTouristPlaceinIndia_1.readFeatures(json_MostVisitedTouristPlaceinIndia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MostVisitedTouristPlaceinIndia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MostVisitedTouristPlaceinIndia_1.addFeatures(features_MostVisitedTouristPlaceinIndia_1);
var lyr_MostVisitedTouristPlaceinIndia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MostVisitedTouristPlaceinIndia_1, 
                style: style_MostVisitedTouristPlaceinIndia_1,
                popuplayertitle: 'Most Visited Tourist Place in India',
                interactive: true,
                title: '<img src="styles/legend/MostVisitedTouristPlaceinIndia_1.png" /> Most Visited Tourist Place in India'
            });

lyr_OSMStandard_0.setVisible(true);lyr_MostVisitedTouristPlaceinIndia_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_MostVisitedTouristPlaceinIndia_1];
lyr_MostVisitedTouristPlaceinIndia_1.set('fieldAliases', {'id': 'id', 'Tourist pl': 'Tourist pl', });
lyr_MostVisitedTouristPlaceinIndia_1.set('fieldImages', {'id': '', 'Tourist pl': '', });
lyr_MostVisitedTouristPlaceinIndia_1.set('fieldLabels', {'id': 'no label', 'Tourist pl': 'no label', });
lyr_MostVisitedTouristPlaceinIndia_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});