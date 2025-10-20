// ----------------------
// Types
// ----------------------
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
// ----------------------
// Données de test
// ----------------------
var commands = [
    {
        _id: "1",
        date: 1234566789900,
        totalPrice: 475,
        products: {
            refA: 3,
            refB: 5
        }
    },
    {
        _id: "1",
        date: 1234566789900,
        totalPrice: 475,
        products: {
            refB: 4
        }
    }
];
var products = [
    { ref: "refA", name: "Produit A", price: 75 },
    { ref: "refB", name: "Produit B", price: 50 },
    { ref: "refC", name: "Produit C", price: 100 } // non commandé
];
// ----------------------
// Fonctions simulées
// ----------------------
function getCommands() {
    return Promise.resolve(commands);
}
function getProducts(refList) {
    if (refList === null) {
        return Promise.resolve(products);
    }
    var filtered = products.filter(function (product) { return refList.includes(product.ref); });
    return Promise.resolve(filtered);
}
// ----------------------
// Fonction principale
// ----------------------
function analyzeCommands() {
    return __awaiter(this, void 0, void 0, function () {
        var commands, result, _i, commands_1, command, ref, quantity, ref;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, getCommands()];
                case 1:
                    commands = _a.sent();
                    result = {};
                    for (_i = 0, commands_1 = commands; _i < commands_1.length; _i++) {
                        command = commands_1[_i];
                        for (ref in command.products) {
                            quantity = command.products[ref];
                            result[ref] = (result[ref] || 0) + quantity;
                        }
                    }
                    console.log("Quantités totales par produit :");
                    for (ref in result) {
                        console.log("- ".concat(ref, " : ").concat(result[ref], " unit\u00E9s"));
                    }
                    return [2 /*return*/, result];
            }
        });
    });
}
// ----------------------
// Exécution
// ----------------------
analyzeCommands();
