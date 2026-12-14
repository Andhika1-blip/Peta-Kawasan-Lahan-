var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Tutupan_Lahan_1 = new ol.format.GeoJSON();
var features_Tutupan_Lahan_1 = format_Tutupan_Lahan_1.readFeatures(json_Tutupan_Lahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tutupan_Lahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tutupan_Lahan_1.addFeatures(features_Tutupan_Lahan_1);
var lyr_Tutupan_Lahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tutupan_Lahan_1, 
                style: style_Tutupan_Lahan_1,
                popuplayertitle: 'Tutupan_Lahan',
                interactive: true,
    title: 'Tutupan_Lahan<br />\
    <img src="styles/legend/Tutupan_Lahan_1_0.png" /> Hutan<br />\
    <img src="styles/legend/Tutupan_Lahan_1_1.png" /> Hutn<br />\
    <img src="styles/legend/Tutupan_Lahan_1_2.png" /> Kebun<br />\
    <img src="styles/legend/Tutupan_Lahan_1_3.png" /> Ladang<br />\
    <img src="styles/legend/Tutupan_Lahan_1_4.png" /> Pemukiman<br />\
    <img src="styles/legend/Tutupan_Lahan_1_5.png" /> sawah<br />\
    <img src="styles/legend/Tutupan_Lahan_1_6.png" /> Sawah<br />\
    <img src="styles/legend/Tutupan_Lahan_1_7.png" /> Sungai<br />\
    <img src="styles/legend/Tutupan_Lahan_1_8.png" /> tanah kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_1_9.png" /> Tanah kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_1_10.png" /> Tanah Kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_1_11.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_Tutupan_Lahan_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_Tutupan_Lahan_1];
lyr_Tutupan_Lahan_1.set('fieldAliases', {'id': 'id', 'TTP_Lahan': 'TTP_Lahan', 'Nilai_CP': 'Nilai_CP', });
lyr_Tutupan_Lahan_1.set('fieldImages', {'id': 'TextEdit', 'TTP_Lahan': 'TextEdit', 'Nilai_CP': 'TextEdit', });
lyr_Tutupan_Lahan_1.set('fieldLabels', {'id': 'no label', 'TTP_Lahan': 'inline label - always visible', 'Nilai_CP': 'no label', });
lyr_Tutupan_Lahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});