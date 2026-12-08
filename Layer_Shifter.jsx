/*
 * Layer Shifter v1.2
 * Copyright (c) 2026 justanshh. All rights reserved.
 * Author: justanshh - https://github.com/justanshh/layer-shifter
 *
 * PROPRIETARY NOTICE: This source file is the property of justanshh.
 * No permission is granted to copy, modify, distribute, sublicense or
 * reuse this code, in whole or in part, including through automated
 * tools or AI systems, without prior written permission.
 */

(function (thisObj) {
var uiResetDefaults = null;
function scriptBuildUI(thisObj) {
function ease(easeType, easeTime, currentIteration, totalIterations, startValue, changeInValue) {
function easeInQuad(currentIteration, totalIterations, startValue, changeInValue) {
return (changeInValue * (currentIteration /= totalIterations) * currentIteration) + startValue;
}
function easeOutQuad(currentIteration, totalIterations, startValue, changeInValue) {
return (-changeInValue * (currentIteration /= totalIterations) * (currentIteration - 2)) + startValue;
}
function easeInOutQuad(currentIteration, totalIterations, startValue, changeInValue) {
if ((currentIteration /= (totalIterations / 2)) < 1) { 
return ((changeInValue / 2) * currentIteration * currentIteration) + startValue;
}
return ((-changeInValue / 2) * ((--currentIteration * (currentIteration - 2)) - 1)) + startValue;
}
function easeInCubic(currentIteration, totalIterations, startValue, changeInValue) {
return (changeInValue * Math.pow(currentIteration / totalIterations, 3)) + startValue;
}
function easeOutCubic(currentIteration, totalIterations, startValue, changeInValue) {
return (changeInValue * (Math.pow((currentIteration / totalIterations) - 1, 3) + 1)) + startValue;
}
function easeInOutCubic(currentIteration, totalIterations, startValue, changeInValue) {
if ((currentIteration /= (totalIterations / 2)) < 1) { 
return ((changeInValue / 2) * Math.pow(currentIteration, 3)) + startValue;
}
return ((changeInValue / 2) * (Math.pow(currentIteration - 2, 3) + 2)) + startValue;
}
function easeInQuart(currentIteration, totalIterations, startValue, changeInValue) {
return (changeInValue * Math.pow(currentIteration / totalIterations, 4)) + startValue;
}
function easeOutQuart(currentIteration, totalIterations, startValue, changeInValue) {
return (-changeInValue * (Math.pow((currentIteration / totalIterations) - 1, 4) - 1)) + startValue;
}
function easeInOutQuart(currentIteration, totalIterations, startValue, changeInValue) {
if ((currentIteration /= (totalIterations / 2)) < 1) { 
return ((changeInValue / 2) * Math.pow(currentIteration, 4)) + startValue;
}
return ((-changeInValue / 2) * (Math.pow(currentIteration - 2, 4) - 2)) + startValue;
}
function easeInQuint(currentIteration, totalIterations, startValue, changeInValue) {
return (changeInValue * Math.pow(currentIteration / totalIterations, 5)) + startValue;
}
function easeOutQuint(currentIteration, totalIterations, startValue, changeInValue) {
return (changeInValue * (Math.pow((currentIteration / totalIterations) - 1, 5) + 1)) + startValue;
}
function easeInOutQuint(currentIteration, totalIterations, startValue, changeInValue) {
if ((currentIteration /= (totalIterations / 2)) < 1) { 
return ((changeInValue / 2) * Math.pow(currentIteration, 5)) + startValue;
}
return ((changeInValue / 2) * (Math.pow(currentIteration - 2, 5) + 2)) + startValue;
}
function easeInExpo(currentIteration, totalIterations, startValue, changeInValue) {
return (changeInValue * Math.pow(2, 10 * ((currentIteration / totalIterations) - 1))) + startValue;
}
function easeOutExpo(currentIteration, totalIterations, startValue, changeInValue) {
return (changeInValue * (-Math.pow(2, (-10 * currentIteration) / totalIterations) + 1)) + startValue;
}
function easeInOutExpo(currentIteration, totalIterations, startValue, changeInValue) {
if ((currentIteration /= (totalIterations / 2)) < 1) { 
return ((changeInValue / 2) * Math.pow(2, 10 * (currentIteration - 1))) + startValue;
}
return ((changeInValue / 2) * (-Math.pow(2, -10 * --currentIteration) + 2)) + startValue;
}
if (easeTime == selectionString.ease.easeTime.easeInOut) { 
if (easeType == selectionString.ease.easeType.quad) { 
return easeInOutQuad(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.cubic) {
return easeInOutCubic(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.quart) {
return easeInOutQuart(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.quint) {
return easeInOutQuint(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.expo) {
return easeInOutExpo(currentIteration, totalIterations, startValue, changeInValue);
}
else {
alert("No ease type selected");
}
}
else if (easeTime == selectionString.ease.easeTime.easeIn) {
if (easeType == selectionString.ease.easeType.quad) { 
return easeInQuad(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.cubic) {
return easeInCubic(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.quart) {
return easeInQuart(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.quint) {
return easeInQuint(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.expo) {
return easeInExpo(currentIteration, totalIterations, startValue, changeInValue);
}
else {
alert("No ease type selected");
}
}
else if (easeTime == selectionString.ease.easeTime.easeOut) {
if (easeType == selectionString.ease.easeType.quad) { 
return easeOutQuad(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.cubic) {
return easeOutCubic(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.quart) {
return easeOutQuart(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.quint) {
return easeOutQuint(currentIteration, totalIterations, startValue, changeInValue);
}
else if (easeType == selectionString.ease.easeType.expo) {
return easeOutExpo(currentIteration, totalIterations, startValue, changeInValue);
}
else {
alert("No ease type selected");
}
}
else {
alert("No ease time selected");
}
}
function offsetLayers(allLayers, offset, doStagger) {
for (var i = 0; i < allLayers.length; i += 1) { 
if (doStagger) { 
if (easeTypeMenu.selection.text == selectionString.ease.easeType.linear) { 
allLayers[i].startTime = allLayers[i].startTime + (i * offset);
}
else {
allLayers[i].startTime = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, allLayers.length - 1, allLayers[i].startTime, (allLayers[allLayers.length - 1].startTime + (allLayers.length * offset)) - allLayers[allLayers.length - 1].startTime);
}
}
else {
allLayers[i].startTime = allLayers[i].startTime + offset;
}}
}
function trimStart(allLayers, offset, doStagger) {
for (var i = 0; i < allLayers.length; i += 1) { 
var outPoint = allLayers[i].outPoint;
if (doStagger) { 
if (easeTypeMenu.selection.text == selectionString.ease.easeType.linear) { 
allLayers[i].inPoint = allLayers[i].inPoint + (i * offset);
}
else {
allLayers[i].inPoint = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, allLayers.length - 1, allLayers[i].inPoint, (allLayers[allLayers.length - 1].inPoint + (allLayers.length * offset)) - allLayers[allLayers.length - 1].inPoint);
}
}
else {
allLayers[i].inPoint = allLayers[i].inPoint + offset;
}
allLayers[i].outPoint = outPoint;}
}
function trimEnd(allLayers, offset, doStagger) {
for (var i = 0; i < allLayers.length; i += 1) { 
if (doStagger) { 
if (easeTypeMenu.selection.text == selectionString.ease.easeType.linear) { 
allLayers[i].outPoint = allLayers[i].outPoint - (i * offset);
}
else {
allLayers[i].outPoint = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, allLayers.length - 1, allLayers[i].outPoint, (allLayers[allLayers.length - 1].outPoint - (allLayers.length * offset)) - allLayers[allLayers.length - 1].outPoint);
}
}
else {
allLayers[i].outPoint = allLayers[i].outPoint - offset;
}}
}
function offsetKeys(selectedProps, offset, doStagger) {
function shiftKeyToNewTime(propInfo, offset, staggerMultiplier) {
for (var j = 0; j < propInfo.keyTimes.length; j += 1) { 
var curKeyIndex = propInfo.prop.nearestKeyIndex(propInfo.keyTimes[j]);
propInfo.prop.removeKey(curKeyIndex);}
var newTimes = new Array();
for (var i = 0; i < propInfo.keyTimes.length; i += 1) { 
if (easeTypeMenu.selection.text == selectionString.ease.easeType.linear) { 
newTimes[newTimes.length] = propInfo.keyTimes[i] + (staggerMultiplier * offset);
}
else {
var easeRatio = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, staggerMultiplier, props.length - 1, 0, 1);
newTimes[newTimes.length] = propInfo.keyTimes[i] + (easeRatio * staggerMultiplier * offset);
}}
propInfo.prop.setValuesAtTimes(newTimes, propInfo.vals);
for (var m = 0; m < newTimes.length; m += 1) { 
var newKeyIndex = propInfo.prop.nearestKeyIndex(newTimes[m]);
if (propInfo.outInterps[m] !== KeyframeInterpolationType.HOLD) { 
propInfo.prop.setTemporalEaseAtKey(newKeyIndex, propInfo.inTempEases[m], propInfo.outTempEases[m]);
}
propInfo.prop.setInterpolationTypeAtKey(newKeyIndex, propInfo.inInterps[m], propInfo.outInterps[m]);
if (((propInfo.inInterps[m] === KeyframeInterpolationType.BEZIER) && (propInfo.outInterps[m] === KeyframeInterpolationType.BEZIER)) && (propInfo.tempContBeziers[m])) { 
propInfo.prop.setTemporalContinuousAtKey(newKeyIndex, propInfo.tempContBeziers[m]);
propInfo.prop.setTemporalAutoBezierAtKey(newKeyIndex, propInfo.tempAutoBeziers[m]);
}
if ((propInfo.prop.propertyValueType === PropertyValueType.TwoD_SPATIAL) || (propInfo.prop.propertyValueType === PropertyValueType.ThreeD_SPATIAL)) { 
propInfo.prop.setSpatialContinuousAtKey(newKeyIndex, propInfo.spatContBeziers[m]);
propInfo.prop.setSpatialAutoBezierAtKey(newKeyIndex, propInfo.spatAutoBeziers[m]);
propInfo.prop.setSpatialTangentsAtKey(newKeyIndex, propInfo.inSpatTangents[m], propInfo.outSpatTangents[m]);
propInfo.prop.setRovingAtKey(newKeyIndex, propInfo.rovings[m]);
}}
}
function getPropsSelectedKeys(selectedProps) {
var props = new Array();
for (var i = 0; i < selectedProps.length; i += 1) { 
prop = selectedProps[i];
if (prop.matchName === "ADBE Marker") { 
continue ;
}
if (!prop.isTimeVarying) { 
continue ;
}
propInfo = new Object();
propInfo.prop = prop;
propInfo.keyTimes = new Array();
propInfo.vals = new Array();
propInfo.inInterps = new Array();
propInfo.outInterps = new Array();
propInfo.inTempEases = new Array();
propInfo.outTempEases = new Array();
propInfo.tempAutoBeziers = new Array();
propInfo.tempContBeziers = new Array();
propInfo.spatAutoBeziers = new Array();
propInfo.spatContBeziers = new Array();
propInfo.inSpatTangents = new Array();
propInfo.outSpatTangents = new Array();
propInfo.rovings = new Array();
for (var j = 1; j <= prop.numKeys; j += 1) { 
if (prop.keySelected(j)) { 
propInfo.keyTimes[propInfo.keyTimes.length] = prop.keyTime(j);
propInfo.vals[propInfo.vals.length] = prop.keyValue(j);
propInfo.inInterps[propInfo.inInterps.length] = prop.keyInInterpolationType(j);
propInfo.outInterps[propInfo.outInterps.length] = prop.keyOutInterpolationType(j);
if (propInfo.outInterps[propInfo.outInterps.length] !== KeyframeInterpolationType.HOLD) { 
propInfo.inTempEases[propInfo.inTempEases.length] = prop.keyInTemporalEase(j);
propInfo.outTempEases[propInfo.outTempEases.length] = prop.keyOutTemporalEase(j);
}
else {
propInfo.outTempEases[propInfo.outTempEases.length] = null;
}
if ((propInfo.inInterps[propInfo.inInterps.length] === KeyframeInterpolationType.BEZIER) && (propInfo.outInterps[propInfo.outInterps.length] === KeyframeInterpolationType.BEZIER)) { 
propInfo.tempAutoBeziers[propInfo.tempAutoBeziers.length] = prop.keyTemporalAutoBezier(j);
propInfo.tempContBeziers[propInfo.tempContBeziers.length] = prop.keyTemporalContinuous(j);
}
else {
propInfo.tempAutoBeziers[propInfo.tempAutoBeziers.length] = null;
propInfo.tempContBeziers[propInfo.tempContBeziers.length] = null;
}
if ((prop.propertyValueType === PropertyValueType.TwoD_SPATIAL) || (prop.propertyValueType === PropertyValueType.ThreeD_SPATIAL)) { 
propInfo.spatAutoBeziers[propInfo.spatAutoBeziers.length] = prop.keySpatialAutoBezier(j);
propInfo.spatContBeziers[propInfo.spatContBeziers.length] = prop.keySpatialContinuous(j);
propInfo.inSpatTangents[propInfo.inSpatTangents.length] = prop.keyInSpatialTangent(j);
propInfo.outSpatTangents[propInfo.outSpatTangents.length] = prop.keyOutSpatialTangent(j);
propInfo.rovings[propInfo.rovings.length] = prop.keyRoving(j);
}
else {
propInfo.spatAutoBeziers[propInfo.spatAutoBeziers.length] = null;
propInfo.spatContBeziers[propInfo.spatContBeziers.length] = null;
propInfo.inSpatTangents[propInfo.inSpatTangents.length] = null;
propInfo.outSpatTangents[propInfo.outSpatTangents.length] = null;
propInfo.rovings[propInfo.rovings.length] = null;
}
}}
if (propInfo.keyTimes.length > 0) { 
props[props.length] = propInfo;
}}
return props;
}
var props = getPropsSelectedKeys(selectedProps);
for (var i = 0; i < props.length; i += 1) { 
var propInfo = props[i];
var propKeyTimes = propInfo.keyTimes;
if (doStagger) { 
if (i == 0) { 
continue ;
}
shiftKeyToNewTime(propInfo, offset, i);
}
else {
shiftKeyToNewTime(propInfo, offset, 1);
}}
}
function offsetProp(selectedProps, offsetX, offsetY, offsetZ, doStagger) {
for (var i = 0; i < selectedProps.length; i += 1) { 
var originalX = null;
var originalY = null;
var originalZ = null;
var newX = null;
var newY = null;
var newZ = null;
if (!(selectedProps[i].value instanceof Array)) { 
originalX = selectedProps[i].value;
}
if ((selectedProps[i].value instanceof Array) && (selectedProps[i].value.length == 2)) { 
originalX = selectedProps[i].value[0];
originalY = selectedProps[i].value[1];
}
if ((selectedProps[i].value instanceof Array) && (selectedProps[i].value.length == 3)) { 
originalX = selectedProps[i].value[0];
originalY = selectedProps[i].value[1];
originalZ = selectedProps[i].value[2];
}
if (selectedProps[i].propertyValueType == PropertyValueType.OneD) { 
if (doStagger) { 
if (easeTypeMenu.selection.text == selectionString.ease.easeType.linear) { 
newX = originalX + (i * offsetX);
}
else {
newX = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, selectedProps.length - 1, selectedProps[0].value, selectedProps[i].value + (offsetX * i));
}
}
else {
newX = originalX + offsetX;
}
if (selectedProps[i].numKeys > 0) { 
selectedProps[i].setValueAtTime(app.project.activeItem.time, newX);
}
else {
selectedProps[i].setValue(newX);
}
}
else if ((selectedProps[i].propertyValueType == PropertyValueType.TwoD) || (selectedProps[i].propertyValueType == PropertyValueType.TwoD_SPATIAL)) {
if (doStagger) { 
if (easeTypeMenu.selection.text == selectionString.ease.easeType.linear) { 
newX = originalX + (i * offsetX);
newY = originalY + (i * offsetY);
}
else {
newX = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, selectedProps.length - 1, selectedProps[0].value[0], (selectedProps[i].value[0] + (offsetX * i)) - selectedProps[0].value[0]);
newY = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, selectedProps.length - 1, selectedProps[0].value[1], (selectedProps[i].value[1] + (offsetY * i)) - selectedProps[0].value[1]);
}
}
else {
newX = originalX + offsetX;
newY = originalY + offsetY;
}
if (selectedProps[i].numKeys > 0) { 
selectedProps[i].setValueAtTime(app.project.activeItem.time, [newX, newY]);
}
else {
selectedProps[i].setValue([newX, newY]);
}
}
else if ((selectedProps[i].propertyValueType == PropertyValueType.ThreeD) || (selectedProps[i].propertyValueType == PropertyValueType.ThreeD_SPATIAL)) {
if (doStagger) { 
if (easeTypeMenu.selection.text == selectionString.ease.easeType.linear) { 
newX = originalX + (i * offsetX);
newY = originalY + (i * offsetY);
newZ = originalZ + (i * offsetZ);
}
else {
newX = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, selectedProps.length - 1, selectedProps[0].value[0], (selectedProps[i].value[0] + (offsetX * i)) - selectedProps[0].value[0]);
newY = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, selectedProps.length - 1, selectedProps[0].value[1], (selectedProps[i].value[1] + (offsetY * i)) - selectedProps[0].value[1]);
newZ = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, selectedProps.length - 1, selectedProps[0].value[2], (selectedProps[i].value[2] + (offsetZ * i)) - selectedProps[0].value[2]);
}
}
else {
newX = originalX + offsetX;
newY = originalY + offsetY;
newZ = originalZ + offsetZ;
}
if (selectedProps[i].numKeys > 0) { 
selectedProps[i].setValueAtTime(app.project.activeItem.time, [newX, newY, newZ]);
}
else {
selectedProps[i].setValue([newX, newY, newZ]);
}
}
else {
alert("Unsupported Property Value Type \nPlease select a different property type. The script only supports 1D, 2D, and 3D properties.");
return;
}}
}
function sequenceLayers(allLayers, offset, doStagger) {
var lastEndPoint = allLayers[0].outPoint;
for (var i = 1; i < allLayers.length; i += 1) { 
if (doStagger) { 
if (easeTypeMenu.selection.text == selectionString.ease.easeType.linear) { 
allLayers[i].startTime = lastEndPoint + (i * offset);
}
else {
var easeRatio = ease(easeTypeMenu.selection.text, easeTimeMenu.selection.text, i, allLayers.length - 1, 0, 1);
allLayers[i].startTime = allLayers[i].startTime = lastEndPoint + (i * offset * easeRatio);
}
}
else {
allLayers[i].startTime = lastEndPoint + offset;
}
lastEndPoint = allLayers[i].outPoint;}
}
var win = thisObj instanceof Panel ? thisObj : new Window("palette", "Layer Shifter", undefined);
win.orientation = "column";
win.alignChildren = ["fill", "top"];
win.spacing = 7;
win.margins = [12, 12, 12, 12];
function refreshUI() {
try {
win.layout.layout(true);
win.layout.resize();
} catch (err) {}
}
var layoutWidth = 470;
var previewText = "";
function panelWidth() {
try {
if (win.size && win.size[0] > 0) { 
return Math.max(250, Math.round(win.size[0] - 24));
}
} catch (err) {}
return 470;
}
function addSection(text) {
var t = win.add("statictext", undefined, "");
t.alignment = ["left", "center"];
t.onDraw = function () {
var g = this.graphics;
g.font = ScriptUI.newFont("dialog", "BOLD", 12);
g.drawString(String(text).toUpperCase(), g.newPen(g.PenType.SOLID_COLOR, [0.62, 0.67, 0.72, 1], 1), 0, 12);
g.moveTo(0, 16);
g.lineTo(layoutWidth, 16);
g.strokePath(g.newPen(g.PenType.SOLID_COLOR, [0.32, 0.32, 0.32, 1], 1));
};
return t;
}
function updatePreview() {
var mode = modeMenu.selection ? modeMenu.selection.text : selectionString.mode.shiftLayers;
var text = mode;
if (mode == selectionString.mode.offsetProp) { 
text += "  |  " + offsetPropXAmt.text + ", " + offsetPropYAmt.text + ", " + offsetPropZAmt.text;
}
else {
text += "  |  " + offsetAmount.text + " " + (offsetFormat.selection ? offsetFormat.selection.text : selectionString.format.frames);
}
if (easeTypeMenu.selection && easeTypeMenu.selection.text != selectionString.ease.easeType.linear) { 
text += "  |  " + (easeTimeMenu.selection ? easeTimeMenu.selection.text : "") + " / " + easeTypeMenu.selection.text;
}
previewText = text;
}
function onOptionChange() {
updatePreview();
refreshUI();
}
var headerGroup = win.add("group", undefined, "Header");
headerGroup.orientation = "row";
headerGroup.alignment = ["fill", "top"];
headerGroup.alignChildren = ["left", "center"];
headerGroup.spacing = 0;
var titleText = headerGroup.add("statictext", undefined, "");
titleText.alignment = ["fill", "center"];
titleText.helpTip = "Layer Shifter - stagger, offset and trim layers, keyframes and properties";
titleText.onDraw = function () {
var g = this.graphics;
var w = layoutWidth;
g.newPath();
g.rectPath(0, 0, w, 50);
g.fillPath(g.newBrush(g.BrushType.SOLID_COLOR, [0.105, 0.12, 0.15, 1]));
g.newPath();
g.rectPath(0, 0, 3, 50);
g.fillPath(g.newBrush(g.BrushType.SOLID_COLOR, [0.24, 0.56, 0.96, 1]));
g.font = ScriptUI.newFont("dialog", "BOLD", 18);
g.drawString("Layer Shifter", g.newPen(g.PenType.SOLID_COLOR, [0.95, 0.95, 0.95, 1], 1), 12, 22);
g.font = ScriptUI.newFont("dialog", "REGULAR", 11);
g.drawString("v" + scriptInfo.version, g.newPen(g.PenType.SOLID_COLOR, [0.55, 0.58, 0.62, 1], 1), Math.max(0, w - 34), 21);
g.font = ScriptUI.newFont("dialog", "REGULAR", 10);
g.drawString(previewText, g.newPen(g.PenType.SOLID_COLOR, [0.66, 0.72, 0.8, 1], 1), 12, 39);
};
var modeLabel = addSection("Mode");
var menuGroup = win.add("group", undefined, "Menu");
menuGroup.orientation = "row";
menuGroup.alignment = ["fill", "top"];
menuGroup.alignChildren = ["left", "center"];
menuGroup.spacing = 5;
var modeMenu = menuGroup.add("dropdownlist", undefined, [selectionString.mode.shiftLayers, selectionString.mode.trimStart, selectionString.mode.trimEnd, selectionString.mode.offsetKeyframes, selectionString.mode.offsetProp, selectionString.mode.sequenceLayers]);
modeMenu.selection = 0;
modeMenu.alignment = ["left", "center"];
modeMenu.preferredSize = [150, 25];
modeMenu.helpTip = "What to shift: layers, trims, keyframes, properties or sequencing";
var orderMenu = menuGroup.add("dropdownlist", undefined, [selectionString.order.selected, selectionString.order.random]);
orderMenu.selection = 0;
orderMenu.alignment = ["left", "center"];
orderMenu.preferredSize = [95, 25];
orderMenu.helpTip = "Order of process";
var hintText = win.add("statictext", undefined, "Offset layer start times.");
hintText.alignment = ["left", "center"];
hintText.preferredSize = [250, 16];
var easeLabel = addSection("Easing");
var easeGroup = win.add("group", undefined, "Menu");
easeGroup.orientation = "row";
easeGroup.alignment = ["fill", "top"];
easeGroup.alignChildren = ["left", "center"];
easeGroup.spacing = 5;
var easeTimeMenu = easeGroup.add("dropdownlist", undefined, [selectionString.ease.easeTime.easeInOut, selectionString.ease.easeTime.easeIn, selectionString.ease.easeTime.easeOut]);
easeTimeMenu.selection = 0;
easeTimeMenu.alignment = ["left", "center"];
easeTimeMenu.preferredSize = [140, 25];
easeTimeMenu.helpTip = "Ease timing applied to staggers";
var easeTypeMenu = easeGroup.add("dropdownlist", undefined, [selectionString.ease.easeType.linear, selectionString.ease.easeType.quad, selectionString.ease.easeType.cubic, selectionString.ease.easeType.quart, selectionString.ease.easeType.quint, selectionString.ease.easeType.expo]);
easeTypeMenu.selection = 0;
easeTypeMenu.alignment = ["left", "center"];
easeTypeMenu.preferredSize = [105, 25];
easeTypeMenu.helpTip = "Ease strength";
var offsetLabel = addSection("Amount");
var offsetGroup = win.add("group", undefined, "Item Group");
offsetGroup.orientation = "row";
offsetGroup.alignment = ["fill", "top"];
offsetGroup.alignChildren = ["left", "center"];
offsetGroup.spacing = 5;
var offsetTitle = offsetGroup.add("statictext", undefined, "Offset: ");
offsetTitle.alignment = ["left", "center"];
var offsetAmount = offsetGroup.add("edittext", undefined, "3");
offsetAmount.alignment = ["left", "center"];
offsetAmount.preferredSize = [70, 25];
offsetAmount.helpTip = "Offset amount";
var offsetFormat = offsetGroup.add("dropdownlist", undefined, [selectionString.format.frames, selectionString.format.seconds]);
offsetFormat.selection = 0;
offsetFormat.alignment = ["left", "center"];
offsetFormat.preferredSize = [110, 25];
offsetFormat.helpTip = "Time unit";
var offsetPropGroup = win.add("group", undefined, "Prop Group");
offsetPropGroup.orientation = "row";
offsetPropGroup.alignment = ["fill", "top"];
offsetPropGroup.alignChildren = ["left", "center"];
offsetPropGroup.spacing = 5;
var offsetPropTitle = offsetPropGroup.add("statictext", undefined, "X/Y/Z: ");
offsetPropTitle.alignment = ["left", "center"];
var offsetPropXAmt = offsetPropGroup.add("edittext", undefined, "5");
offsetPropXAmt.alignment = ["left", "center"];
offsetPropXAmt.preferredSize = [60, 25];
offsetPropXAmt.helpTip = "X offset";
var offsetPropYAmt = offsetPropGroup.add("edittext", undefined, "0");
offsetPropYAmt.alignment = ["left", "center"];
offsetPropYAmt.preferredSize = [60, 25];
offsetPropYAmt.helpTip = "Y offset";
var offsetPropZAmt = offsetPropGroup.add("edittext", undefined, "0");
offsetPropZAmt.alignment = ["left", "center"];
offsetPropZAmt.preferredSize = [60, 25];
offsetPropZAmt.helpTip = "Z offset";
var btnGrp = win.add("group", undefined, "");
btnGrp.alignment = ["fill", "top"];
btnGrp.alignChildren = ["left", "center"];
btnGrp.spacing = 5;
var shiftBtn = btnGrp.add("button", undefined, "Stagger");
shiftBtn.alignment = ["left", "center"];
shiftBtn.preferredSize = [105, 25];
shiftBtn.helpTip = "Stagger with easing. Shift+click for a uniform offset.";
var uniformBtn = btnGrp.add("button", undefined, "Shift");
uniformBtn.alignment = ["left", "center"];
uniformBtn.preferredSize = [105, 25];
uniformBtn.helpTip = "Offset everything by the same amount, without stagger.";
var helpBtn = btnGrp.add("iconbutton", undefined, undefined, {style: "toolbutton"});
helpBtn.preferredSize = [25, 25];
helpBtn.alignment = ["right", "center"];
addBinaryImagetoUI(binaryImages.settings, helpBtn);
var statusText = win.add("statictext", undefined, "Ready");
statusText.alignment = ["left", "center"];
statusText.preferredSize = [250, 16];
offsetPropGroup.maximumSize = [0, 0];
offsetPropGroup.visible = false;
modeMenu.onChange = function () {
var showProp = modeMenu.selection.text == selectionString.mode.offsetProp;
var hints = {};
hints[selectionString.mode.shiftLayers] = "Offset layer start times.";
hints[selectionString.mode.trimStart] = "Offset layer in-points.";
hints[selectionString.mode.trimEnd] = "Offset layer out-points.";
hints[selectionString.mode.offsetKeyframes] = "Offset selected keyframes.";
hints[selectionString.mode.offsetProp] = "Offset selected values.";
hints[selectionString.mode.sequenceLayers] = "Chain layers back to back.";
hintText.text = hints[modeMenu.selection.text] || "";
updatePreview();
offsetPropGroup.maximumSize = showProp ? [9999, 9999] : [0, 0];
offsetGroup.maximumSize = showProp ? [0, 0] : [9999, 9999];
offsetPropGroup.visible = showProp;
offsetGroup.visible = !showProp;
refreshUI();
};
uiResetDefaults = function () {
modeMenu.selection = 0;
orderMenu.selection = 0;
easeTimeMenu.selection = 0;
easeTypeMenu.selection = 0;
offsetAmount.text = "3";
offsetFormat.selection = 0;
offsetPropXAmt.text = "5";
offsetPropYAmt.text = "0";
offsetPropZAmt.text = "0";
modeMenu.onChange();
statusText.text = "Defaults restored";
refreshUI();
};
var inLayout = false;
function layoutControls() {
if (inLayout) { 
return;
}
inLayout = true;
var W = panelWidth();
layoutWidth = W;
var gap = 5;
titleText.preferredSize = [W, 52];
modeLabel.preferredSize = [W, 18];
easeLabel.preferredSize = [W, 18];
offsetLabel.preferredSize = [W, 18];
hintText.preferredSize = [W, 16];
statusText.preferredSize = [W, 16];
var modeW = Math.round(W * 0.58);
modeMenu.preferredSize = [modeW, 25];
orderMenu.preferredSize = [W - modeW - gap, 25];
var easeW = Math.round(W * 0.55);
easeTimeMenu.preferredSize = [easeW, 25];
easeTypeMenu.preferredSize = [W - easeW - gap, 25];
var editW = Math.round((W - 65) * 0.4);
offsetAmount.preferredSize = [editW, 25];
offsetFormat.preferredSize = [W - 60 - gap - editW - gap, 25];
var xyzW = Math.floor((W - 53 - (gap * 3)) / 3);
offsetPropXAmt.preferredSize = [xyzW, 25];
offsetPropYAmt.preferredSize = [xyzW, 25];
offsetPropZAmt.preferredSize = [xyzW, 25];
var btnW = Math.round((W - 25 - (gap * 2)) * 0.58);
shiftBtn.preferredSize = [btnW, 25];
uniformBtn.preferredSize = [W - 25 - (gap * 2) - btnW, 25];
helpBtn.preferredSize = [25, 25];
inLayout = false;
}
layoutControls();
orderMenu.onChange = onOptionChange;
easeTimeMenu.onChange = onOptionChange;
easeTypeMenu.onChange = onOptionChange;
offsetAmount.onChange = onOptionChange;
offsetFormat.onChange = onOptionChange;
offsetPropXAmt.onChange = onOptionChange;
offsetPropYAmt.onChange = onOptionChange;
offsetPropZAmt.onChange = onOptionChange;
updatePreview();
function applyOffset(doStagger) {
app.beginUndoGroup("Layer Shifter: " + modeMenu.selection.text);
var myComp = app.project.activeItem;
var selectedLayers = myComp.selectedLayers;
var selectedProps = [];
if ((myComp.selectedProperties != null) && (myComp.selectedProperties.length > 0)) { 
for (var i = 0; i < myComp.selectedProperties.length; i += 1) { 
if (myComp.selectedProperties[i].canVaryOverTime) { 
selectedProps.push(myComp.selectedProperties[i]);
}}
}
if (offsetFormat.selection.toString() == selectionString.format.frames) { 
offset = parseFloat(offsetAmount.text) / app.project.activeItem.frameRate;
}
else {
offset = parseFloat(offsetAmount.text);
}
if (orderMenu.selection.toString() == selectionString.order.random) { 
if (selectedLayers.length > 0) { 
shuffleArray(selectedLayers);
}
if (selectedProps.length > 0) { 
shuffleArray(selectedProps);
}
}
if (modeMenu.selection.toString() == selectionString.mode.shiftLayers) { 
offsetLayers(selectedLayers, offset, doStagger);
}
else if (modeMenu.selection.toString() == selectionString.mode.trimStart) {
trimStart(selectedLayers, offset, doStagger);
}
else if (modeMenu.selection.toString() == selectionString.mode.trimEnd) {
trimEnd(selectedLayers, offset, doStagger);
}
else if (modeMenu.selection.toString() == selectionString.mode.offsetKeyframes) {
offsetKeys(selectedProps, offset, doStagger);
}
else if (modeMenu.selection.toString() == selectionString.mode.offsetProp) {
offsetProp(selectedProps, parseFloat(offsetPropXAmt.text), parseFloat(offsetPropYAmt.text), parseFloat(offsetPropZAmt.text), doStagger);
}
else if (modeMenu.selection.toString() == selectionString.mode.sequenceLayers) {
sequenceLayers(selectedLayers, offset, doStagger);
}
else {
alert("Select an offset mode");
}
app.endUndoGroup();
statusText.text = "Done: " + selectedLayers.length + " layers, " + selectedProps.length + " props";
refreshUI();
}
shiftBtn.onClick = function () {
applyOffset(!ScriptUI.environment.keyboardState.shiftKey);
};
uniformBtn.onClick = function () {
applyOffset(false);
};
helpBtn.onClick = function () {
buildSettingsWin();
};
win.onResizing = win.onResize = function () {
layoutControls();
this.layout.resize();
};
win instanceof Window ? (win.center(), win.show()) : (win.layout.layout(true), win.layout.resize());
}
function shuffleArray(array) {
for (var i = array.length - 1; i > 0; i--) { 
var j = Math.floor(Math.random() * (i + 1));
var temp = array[i];
array[i] = array[j];
array[j] = temp;}
return array;
}
function buildSettingsWin() {
var win = new Window("dialog", "Layer Shifter Settings", undefined, {resizeable: true});
win.alignment = ["fill", "fill"];
win.alignChildren = ["fill", "top"];
win.spacing = 8;
win.margins = [15, 15, 15, 15];
win.preferredSize = [420, 260];
win.orientation = "column";
var headerGroup = win.add("group", undefined, "Header");
headerGroup.orientation = "row";
headerGroup.alignment = ["fill", "top"];
headerGroup.alignChildren = ["left", "center"];
headerGroup.spacing = 5;
var infoGroup = headerGroup.add("group", undefined, "Info");
infoGroup.alignment = ["left", "center"];
infoGroup.alignChildren = ["left", "center"];
var infoText = infoGroup.add("statictext", undefined, undefined, {multiline: true});
var generalGroup = win.add("panel", undefined, "General");
generalGroup.alignment = ["fill", "top"];
generalGroup.alignChildren = ["left", "top"];
generalGroup.margins = [10, 16, 10, 10];
generalGroup.spacing = 6;
var tip1Txt = generalGroup.add("statictext", undefined, "Stagger: stagger with easing.");
tip1Txt.alignment = ["left", "top"];
var tip2Txt = generalGroup.add("statictext", undefined, "Shift+click (or Shift) for a uniform offset.");
tip2Txt.alignment = ["left", "top"];
var tip3Txt = generalGroup.add("statictext", undefined, "Amount: frames or seconds.");
tip3Txt.alignment = ["left", "top"];
var tip4Txt = generalGroup.add("statictext", undefined, "X/Y/Z applies in Shift Properties.");
tip4Txt.alignment = ["left", "top"];
var resetBtn = generalGroup.add("button", undefined, "Reset Defaults");
resetBtn.alignment = ["left", "center"];
var btnGroup = win.add("group", undefined, "Buttons");
btnGroup.orientation = "row";
btnGroup.alignment = ["right", "bottom"];
btnGroup.alignChildren = ["right", "center"];
btnGroup.spacing = 5;
var okBtn = btnGroup.add("button", undefined, "OK");
var cancelBtn = btnGroup.add("button", undefined, "Cancel");
infoText.text = scriptInfo.name + " v" + scriptInfo.version + "\nStagger, offset and sequence." + "\n\u00a9 2026 " + scriptInfo.author;
resetBtn.onClick = function () {
if (uiResetDefaults) { 
uiResetDefaults();
}
};
okBtn.onClick = function () {
win.close(1);
};
cancelBtn.onClick = function () {
win.close(0);
};
win.onResizing = win.onResize = function () {
win.layout.resize();
};
win instanceof Window ? (win.center(), win.show()) : (win.layout.layout(true), win.layout.resize());
}
function buildAlertWin(title, header, message) {
var win = new Window("dialog", title, undefined);
win.alignment = ["fill", "fill"];
win.spacing = 5;
win.preferredSize = [300, 125];
win.orientation = "column";
var alertGroup = win.add("Group", undefined, "Group");
alertGroup.alignment = ["fill", "top"];
var alertMsg = alertGroup.add("statictext", undefined, undefined, {multiline: true});
alertMsg.alignment = ["left", "top"];
var btnGroup = win.add("group", undefined, "Buttons");
btnGroup.orientation = "row";
btnGroup.alignment = ["right", "bottom"];
var okBtn = btnGroup.add("button", undefined, "OK");
alertMsg.text = header + "\n\n" + message + "\n\n";
okBtn.onClick = function () {
win.close();
};
win.onResizing = win.onResize = function () {
win.layout.resize();
};
win instanceof Window ? (win.center(), win.show()) : (win.layout.layout(true), win.layout.resize());
}
function addBinaryImagetoUI(binaryString, uiElement) {
uiElement.image = binaryString;
}
if (typeof JSON !== "object") { 
JSON = {};
}
(function () {
function f(e) {
return e < 10 ? "0" + e : e;
}
function quote(e) {
escapable.lastIndex = 0;
return escapable.test(e) ? "\"" + e.replace(escapable, function (e) {
var t = meta[e];
return typeof t === "string" ? t : "\\u" + ("0000" + e.charCodeAt(0).toString(16)).slice(-4);
}) + "\"" : "\"" + e + "\"";
}
function str(e, t) {
var o = gap;
var a = t[e];
if (((a) && (typeof a === "object")) && (typeof a.toJSON === "function")) { 
a = a.toJSON(e);
}
if (typeof rep === "function") { 
a = rep.call(t, e, a);
}
switch (typeof a) { 
case "string":
return quote(a);
case "number":
return isFinite(a) ? String(a) : "null";
case "boolean":
case "null":
return String(a);
case "object":
if (!a) { 
return "null";
}
gap += indent;
u = [];
if (Object.prototype.toString.apply(a) === "[object Array]") { 
s = a.length;
for (var n = 0; n < s; n += 1) { 
u[n] = (str(n, a)) || ("null");}
i = u.length === 0 ? "[]" : gap ? "[\n" + gap + u.join(",\n" + gap) + "\n" + o + "]" : "[" + u.join(",") + "]";
gap = o;
return i;
}
if ((rep) && (typeof rep === "object")) { 
s = rep.length;
for (var n = 0; n < s; n += 1) { 
if (typeof rep[n] === "string") { 
r = rep[n];
i = str(r, a);
if (i) { 
u.push(quote(r) + gap ? ": " : ":" + i);
}
}}
}
else {
for (var r in a) { 
if (Object.prototype.hasOwnProperty.call(a, r)) { 
i = str(r, a);
if (i) { 
u.push(quote(r) + gap ? ": " : ":" + i);
}
}
}
}
i = u.length === 0 ? "{}" : gap ? "{\n" + gap + u.join(",\n" + gap) + "\n" + o + "}" : "{" + u.join(",") + "}";
gap = o;
return i;
}
}
"use strict";
if (typeof Date.prototype.toJSON !== "function") { 
Date.prototype.toJSON = function () {
return isFinite(this.valueOf()) ? this.getUTCFullYear() + "-" + f(this.getUTCMonth() + 1) + "-" + f(this.getUTCDate()) + "T" + f(this.getUTCHours()) + ":" + f(this.getUTCMinutes()) + ":" + f(this.getUTCSeconds()) + "Z" : null;
};
String.prototype.toJSON = Number.prototype.toJSON = Boolean.prototype.toJSON = function () {
return this.valueOf();
};
}
if (typeof JSON.stringify !== "function") { 
escapable = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;
meta = {"\b": "\\b", "\t": "\\t", "\n": "\\n", "\f": "\\f", "\r": "\\r", "\"": "\\\"", "\\": "\\\\"};
JSON.stringify = function (e, t, n) {
gap = "";
indent = "";
if (typeof n === "number") { 
for (var r = 0; r < n; r += 1) { 
indent += " ";}
}
else {
if (typeof n === "string") { 
indent = n;
}
}
rep = t;
if (((t) && (typeof t !== "function")) && ((typeof t !== "object") || (typeof t.length !== "number"))) { 
throw new Error("JSON.stringify");
}
return str("", {"": e});
};
}
if (typeof JSON.parse !== "function") { 
cx = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;
JSON.parse = function (text, reviver) {
function walk(e, t) {
var i = e[t];
if ((i) && (typeof i === "object")) { 
for (var n in i) { 
if (Object.prototype.hasOwnProperty.call(i, n)) { 
r = walk(i, n);
if (r !== undefined) { 
i[n] = r;
}
else {
delete i[n];
}
}
}
}
return reviver.call(e, t, i);
}
text = String(text);
cx.lastIndex = 0;
if (cx.test(text)) { 
text = text.replace(cx, function (e) {
return "\\u" + ("0000" + e.charCodeAt(0).toString(16)).slice(-4);
});
}
if (/^[\],:{}\s]*$/.test(text.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g, "@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g, "]").replace(/(?:^|:|,)(?:\s*\[)+/g, ""))) { 
j = eval("(" + text + ")");
return typeof reviver === "function" ? walk({"": j}, "") : j;
}
throw new SyntaxError("JSON.parse");
};
}
})();
// Copyright (c) 2026 justanshh. All rights reserved. See the file header and LICENSE.
var scriptInfo = {author: "justanshh", name: "Layer Shifter", url: "https://github.com/justanshh/layer-shifter", version: "1.2"};
var binaryImages = {settings: "\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x0f\x00\x00\x00\x0f\b\x06\x00\x00\x00;\xd6\x95J\x00\x00\x00\x19tEXtSoftware\x00Adobe ImageReadyq\xc9e<\x00\x00\x01^IDATx\xdal\x93\xcf+DQ\x14\xc7\xdf\xd3(\xf2k\'V\xaf)%Q~\xe4Wi2\x92\xc5D6\x8f\x85$\x1b)\xff\x8b\xff@Y()\xbd\xa7l\xac\x99\x94\x9a\x1a\xd9X\xd8X\x90\x95\x12a\x16F\x9e\xcf\xd1\xbd\xd3q\xbb\xa7>\x9d\x1f\xf7|\xe7\xde{\xee\xbc0\xcb\xb2\xc0gi\x9a\xee\xe2\xb6\xe04\x8e\xe3M_Oh\xc54\x8f\xe2\xf24\x9e\x10\xf7\x12\xdfC\x8b\xe9\x8b\xa8?P\x9f\'~%\xae6\xc4\x14\xa7\x89\xafL\xe35\xf4A\xa7\xda\xe4\x1dn\xa0`\xf2Y~\xa0\x9c3I\xbbj\x1c\xf3\x9c\xb0C\t\xc5z\xdcc\x9f\xe1J\x8e\xa8\x0e\xcdN\xad\xca\xae\xe3\x124\x19a\x84\x1bV\r\xcf\xb0(w\x85\x05xRk\x91\xe9\x0f\xc2$I\x0e\xf0+\xd0\xaa\x1a\xfe\xee\xa4&?\";\xda\xcd\xb0O8\x94d\xc3\x11\xd6\xb5P\x8c\\\x86\xf5\xa1Jm\xb0-\xe2}\xa8\xa9\x85\x1c;M8o\xdeo\x04\xd6\xbe\xe1\xd8>\x95\xdc\xa1\x02\xddf\xf1\x11\xd6\xcd\xf3\f\xc8\x11\xcd\xf3\xd9y\x148\xcd\x9d\x9ev\xd9y\x0e\xb17\xe8rj\xe7\b\xe7\xf4\xb4\x97=\xc2\xc0#\x14+\xd2_\n\xd4\xf4^\xd4b\xc5LS\xdb\x17\xdc\xaa\xbc\xd6\x10s\x8cK\xdc$,\x11O\xe1\x07\xc1~1?\x92S\x1f\xc2\xaf\xc1\f\xf1\xc5\xbf\x7f\x98\xe7\xab\xda\xc3\xad\xc2\x11\xcd;\xbe\x9e_\x01\x06\x00l\xa7}/E\x1b~\x90\x00\x00\x00\x00IEND\xaeB`\x82"};
var selectionString = {ease: {easeTime: {easeIn: "Ease In", easeInOut: "Ease In & Out", easeOut: "Ease Out"}, easeType: {cubic: "Cubic", expo: "Expo", linear: "Linear", quad: "Quad", quart: "Quart", quint: "Quint"}}, format: {frames: "Frames", seconds: "Seconds"}, mode: {offsetKeyframes: "Shift Keyframes", offsetProp: "Shift Properties", sequenceLayers: "Sequence Layers", shiftLayers: "Shift Layers", trimEnd: "Trim Out", trimStart: "Trim In"}, order: {random: "Random Order", selected: "Selection Order"}};
scriptBuildUI(thisObj);
})(this);

/*
 * ---------------------------------------------------------------------------
 * Layer Shifter - Copyright (c) 2026 justanshh. All rights reserved.
 * Proprietary and confidential. Unauthorized copying, modification or
 * distribution of this file, in whole or in part, is prohibited.
 * ---------------------------------------------------------------------------
 */