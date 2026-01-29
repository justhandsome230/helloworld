/**
 * eslint-disable @sap/ui5-jsdocs/no-jsdoc
 */

sap.ui.define([
        "sap/ui/core/UIComponent",
        "sap/ui/model/json/JSONModel",
        "sap/ui/Device",
        "my/namespace/helloworld/model/models"
    ],
    function (UIComponent, JSONModel, Device, models) {
        "use strict";

        return UIComponent.extend("my.namespace.helloworld.Component", {
            metadata: {
                manifest: "json"
            },

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {
                // call the base component's init function
                UIComponent.prototype.init.apply(this, arguments);

                // enable routing
                this.getRouter().initialize();

                // set the device model (use fallback if models.createDeviceModel is unavailable)
                var fnCreateDeviceModel = models && models["createDeviceModel"];
                var oDeviceModel = typeof fnCreateDeviceModel === "function"
                    ? fnCreateDeviceModel()
                    : new JSONModel(Device);
                this.setModel(oDeviceModel, "device");
            }
        });
    }
);