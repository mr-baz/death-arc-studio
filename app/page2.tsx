"use client"

import { useState, useEffect } from "react"
import { Settings, Download, Moon, Sun, Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import translations from "@/lib/translations.json"
import firmwareData from "@/lib/data.json"
import versionsData from "@/lib/versions.json"

export default function MiningDashboard() {
    const [theme, setTheme] = useState<"dark" | "light">("dark")
    const [language, setLanguage] = useState<"en" | "fa">("en")

    const [selectedSeries, setSelectedSeries] = useState<string>("")
    const [selectedModel, setSelectedModel] = useState<string>("")
    const [selectedFirmwareType, setSelectedFirmwareType] = useState<string>("VnishMining")
    const [selectedInstallMethod, setSelectedInstallMethod] = useState<string>("NAND")
    const [selectedBoardControl, setSelectedBoardControl] = useState<string>("")
    const [selectedVersion, setSelectedVersion] = useState<string>("")

    const t = translations[language]

    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark")
        } else {
            document.documentElement.classList.remove("dark")
        }
    }, [theme])

    useEffect(() => {
        if (language === "fa") {
            document.documentElement.setAttribute("dir", "rtl")
        } else {
            document.documentElement.setAttribute("dir", "ltr")
        }
    }, [language])

    const showFirmwareDownload =
        selectedSeries &&
        selectedModel &&
        selectedFirmwareType &&
        selectedBoardControl &&
        (selectedFirmwareType === "Stock" ||
            (selectedFirmwareType === "VnishMining" && selectedVersion && selectedInstallMethod))

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"))
    }

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === "en" ? "fa" : "en"))
    }

    // Merge t21 into s21 series
    const getSeriesOptions = () => {
        const seriesKeys = Object.keys(firmwareData.series)
        const uniqueSeries = new Set<string>()

        seriesKeys.forEach((key) => {
            // Merge t21 into s21
            if (key === "t21") {
                uniqueSeries.add("s21")
            } else {
                uniqueSeries.add(key)
            }
        })

        return Array.from(uniqueSeries).map((key) => ({
            key,
            label: `${key.toUpperCase()} Series`,
        }))
    }

    const getModelsForSeries = () => {
        if (!selectedSeries) return []
        let seriesModels = firmwareData.models[selectedSeries as keyof typeof firmwareData.models] || []

        // If s21 is selected, also include t21 models but avoid duplicates
        if (selectedSeries === "s21" && firmwareData.models.t21) {
            const existingIds = seriesModels.map((m) => m.id)
            const t21Models = firmwareData.models.t21.filter((m) => !existingIds.includes(m.id))
            seriesModels = [...seriesModels, ...t21Models]
        }

        return seriesModels
    }

    const getSelectedModelData = () => {
        const models = getModelsForSeries()
        return models.find((m) => m.id === selectedModel)
    }

    const hasStockFirmware = () => {
        const modelData = getSelectedModelData()
        if (!modelData || !modelData.stock) return false
        return modelData.stock.some((item) => item !== "")
    }

    const getAvailableBoardControls = () => {
        const modelData = getSelectedModelData()
        if (!modelData) return []

        if (selectedFirmwareType === "VnishMining") {
            return modelData.controlBoards.map((controlIndex) => firmwareData.controlBoards[controlIndex])
        } else if (selectedFirmwareType === "Stock") {
            const availableControls: string[] = []
            modelData.stock.forEach((item, stockIndex) => {
                if (item !== "") {
                    availableControls.push(firmwareData.controlBoards[stockIndex])
                }
            })
            return availableControls
        }

        return []
    }

    const generateDownloadUrls = () => {
        const DLDomain = "https://dl.vnishmining.com/"
        const modelData = getSelectedModelData()
        if (!modelData) return { install: "", update: "", stock: "" }

        const seriesValue = firmwareData.series[selectedSeries as keyof typeof firmwareData.series]
        const folder = modelData.folder
        const minerModel = modelData.id

        if (selectedFirmwareType === "VnishMining") {
            // Install URL
            const installPrefixName = `VnishMining-${minerModel}-${selectedBoardControl.toLowerCase()}-${selectedInstallMethod.toLowerCase()}`
            const installFileName = `${installPrefixName}-v${selectedVersion}-install.tar.gz`
            const installUrl = `${DLDomain}FW/${selectedVersion}/${seriesValue}/${folder}/${selectedInstallMethod.toUpperCase()}/${installFileName}`

            // Update URL
            const updatePrefixName = `VnishMining-${minerModel.toLowerCase()}-${selectedBoardControl}-${selectedInstallMethod.toLowerCase()}`
            const updateFileName = `${updatePrefixName}-v${selectedVersion}-update.tar.gz`
            const updateUrl = `${DLDomain}FW/${selectedVersion}/${seriesValue}/${folder}/${selectedInstallMethod.toUpperCase()}/${updateFileName}`

            return { install: installUrl, update: updateUrl, stock: "" }
        } else if (selectedFirmwareType === "Stock") {
            // Stock URL
            const boardControlIndex = firmwareData.controlBoards.indexOf(selectedBoardControl)
            const type = selectedBoardControl === "web" ? "Web" : "SD"
            const fileName = modelData.stock[boardControlIndex]
            const stockUrl = `${DLDomain}Antminer_stock/${seriesValue}/${folder}/${type}/${fileName}`

            return { install: "", update: "", stock: stockUrl }
        }

        return { install: "", update: "", stock: "" }
    }

    useEffect(() => {
        setSelectedModel("")
        setSelectedFirmwareType("VnishMining")
        setSelectedBoardControl("")
        setSelectedVersion("")
        setSelectedInstallMethod("NAND")
    }, [selectedSeries])

    useEffect(() => {
        setSelectedFirmwareType("VnishMining")
        setSelectedBoardControl("")
        setSelectedVersion("")
        setSelectedInstallMethod("NAND")
    }, [selectedModel])

    useEffect(() => {
        setSelectedBoardControl("")
        setSelectedVersion("")
    }, [selectedFirmwareType])

    useEffect(() => {
        const availableBoards = getAvailableBoardControls()
        if (availableBoards.length > 0 && !selectedBoardControl) {
            setSelectedBoardControl(availableBoards[0])
        }
    }, [selectedModel, selectedFirmwareType])

    useEffect(() => {
        if (versionsData.versions.length > 0 && !selectedVersion) {
            setSelectedVersion(versionsData.versions[0])
        }
    }, [])

    const downloadUrls = generateDownloadUrls()

    type OS = "Windows" | "Android" | "Other";

    const detectOS = (): OS => {
        const ua = navigator.userAgent;

        if (/Android/i.test(ua)) return "Android";
        if (/Windows/i.test(ua)) return "Windows";

        return "Other";
    };


    const getToolkitDownloads = () => {
        const baseUrl = "https://dl.vnishmining.com/Tools/";
        const { applicationVersions } = versionsData;

        const os = detectOS();

        const items: any[] = [];

        // 1️⃣ Add OS-specific toolkit (as before)
        if (os === "Windows") {
            items.push({
                name: "VnishMining Toolkit",
                platform: "Windows 10 & 11",
                link: `${baseUrl}VnishMining_Toolkit_v${applicationVersions.windows}.msi`,
                color: "#0067b8",
            });
            items.push({
                name: "VnishMining Toolkit",
                platform: "Windows 7 & 8",
                link: `${baseUrl}VnishMining_Toolkit_v${applicationVersions.windows7}-w7.msi`,
                color: "#2F68A3",
            });
        }

        if (os === "Android") {
            items.push({
                name: "VnishMining Toolkit",
                platform: "Android",
                link: `${baseUrl}VnishMining_Toolkit_v${applicationVersions.android}.apk`,
                color: "#08c184",
            });
        }

        // 2️⃣ Append extra tools from JSON
        if (os === "Android") {
            items.push(...firmwareData.tools.android);
        } else {
            items.push(...firmwareData.tools.standalone);
        }

        return items;
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-lg overflow-hidden flex items-center justify-center">
                                    <img src="/vnish-logo.png" alt="VnishMining Logo" className="h-full w-full object-contain" />
                                </div>
                                <h1 className="text-2xl font-bold text-foreground">
                                    <span className="text-primary">Vnish</span> {t.header.title.replace("Vnish ", "")}
                                </h1>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={toggleLanguage}>
                                <Languages className="h-4 w-4 mr-2" />
                                {language === "en" ? "فارسی" : "English"}
                            </Button>
                            <Button variant="outline" size="sm" onClick={toggleTheme}>
                                {theme === "dark" ? (
                                    <>
                                        <Sun className="h-4 w-4 mr-2" />
                                        {t.header.lightMode}
                                    </>
                                ) : (
                                    <>
                                        <Moon className="h-4 w-4 mr-2" />
                                        {t.header.darkMode}
                                    </>
                                )}
                            </Button>
                            <Button variant="outline" size="sm">
                                <Settings className="h-4 w-4 mr-2" />
                                {t.header.settings}
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-6 py-8">

                {/* Stock Firmware Selector Section */}
                <div className="mb-12">
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Download className="h-8 w-8 text-muted-foreground" />
                            <h2 className="text-3xl font-bold text-foreground">{t.firmware.title}</h2>
                        </div>
                        <p className="text-muted-foreground">{t.firmware.subtitle}</p>
                    </div>

                    <Card className="border-border bg-card/50 backdrop-blur">
                        <CardContent className="p-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                                {/* Series Dropdown */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">{t.firmware.series}</label>
                                    <select
                                        value={selectedSeries}
                                        onChange={(e) => {
                                            setSelectedSeries(e.target.value)
                                            setSelectedModel("")
                                            setSelectedBoardControl("")
                                        }}
                                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="">{t.firmware.selectSeries}</option>
                                        {getSeriesOptions().map((series) => (
                                            <option key={series.key} value={series.key}>
                                                {series.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Model Dropdown */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">{t.firmware.model}</label>
                                    <select
                                        value={selectedModel}
                                        onChange={(e) => {
                                            setSelectedModel(e.target.value)
                                            setSelectedBoardControl("")
                                        }}
                                        disabled={!selectedSeries}
                                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <option value="">{t.firmware.selectModel}</option>
                                        {getModelsForSeries().map((model) => (
                                            <option key={model.id} value={model.id}>
                                                {model.folder}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Firmware Type Dropdown */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">{t.firmware.firmwareType}</label>
                                    <select
                                        value={selectedFirmwareType}
                                        onChange={(e) => {
                                            setSelectedFirmwareType(e.target.value)
                                            setSelectedBoardControl("")
                                        }}
                                        disabled={!selectedModel}
                                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <option value="VnishMining">VnishMining</option>
                                        {hasStockFirmware() && <option value="Stock">Stock</option>}
                                    </select>
                                </div>

                                {/* Install Method Dropdown - Only visible when VnishMining is selected */}
                                <div
                                    className={`space-y-2 transition-all duration-300 origin-left ${
                                        selectedFirmwareType === "Stock"
                                            ? "opacity-0 scale-x-0 w-0 overflow-hidden"
                                            : "opacity-100 scale-x-100"
                                    }`}
                                >
                                    <label className="text-sm font-medium text-foreground">{t.firmware.installMethod}</label>
                                    <select
                                        value={selectedInstallMethod}
                                        onChange={(e) => setSelectedInstallMethod(e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="SD">SD</option>
                                        <option value="NAND">NAND</option>
                                    </select>
                                </div>

                                {/* Board Control Dropdown */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">{t.firmware.boardControl}</label>
                                    <select
                                        value={selectedBoardControl}
                                        onChange={(e) => setSelectedBoardControl(e.target.value)}
                                        disabled={!selectedFirmwareType}
                                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <option value="">{t.firmware.selectBoardControl}</option>
                                        {getAvailableBoardControls().map((board) => (
                                            <option key={board} value={board}>
                                                {board.toUpperCase()}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Version Dropdown - Hidden when Stock is selected, animated slide in */}
                                <div
                                    className={`space-y-2 transition-all duration-300 origin-left ${
                                        selectedFirmwareType === "Stock"
                                            ? "opacity-0 scale-x-0 w-0 overflow-hidden"
                                            : "opacity-100 scale-x-100"
                                    }`}
                                >
                                    <label className="text-sm font-medium text-foreground">{t.firmware.version}</label>
                                    <select
                                        value={selectedVersion}
                                        onChange={(e) => setSelectedVersion(e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        {versionsData.versions.map((version) => (
                                            <option key={version} value={version}>
                                                {version}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {showFirmwareDownload && (
                                <div className="mt-8 p-6 border border-border rounded-xl bg-background/50">
                                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                                        {/* Logo */}
                                        <div className="flex-shrink-0">
                                            <div className="h-24 w-24 rounded-xl border-2 border-primary/30 flex items-center justify-center p-2">
                                                <img src="/vnish-logo.png" alt="VnishMining" className="h-full w-full object-contain" />
                                            </div>
                                        </div>

                                        {/* Firmware Info */}
                                        <div className="flex-grow">
                                            <h3 className="text-xl font-bold text-foreground mb-1">
                                                {selectedFirmwareType === "VnishMining" ? t.firmware.vnishFirmware : t.firmware.stockFirmware}
                                            </h3>
                                            <p className="text-primary text-lg mb-2">
                                                {getSelectedModelData()?.folder} ({selectedBoardControl.toUpperCase()} -{" "}
                                                {selectedFirmwareType === "VnishMining"
                                                    ? `${selectedInstallMethod}, ${selectedVersion}`
                                                    : "Stock"}
                                                )
                                            </p>
                                            <div className="flex gap-4 text-sm text-muted-foreground">
                                                <span>{t.firmware.md5}</span>
                                            </div>
                                        </div>

                                        {/* Download Buttons */}
                                        <div className="flex flex-col gap-2 w-full md:w-auto">
                                            {selectedFirmwareType === "VnishMining" ? (
                                                <>
                                                    <Button
                                                        className="bg-primary hover:bg-primary/90 text-white min-w-[200px]"
                                                        onClick={() => window.open(downloadUrls.install, "_blank")}
                                                    >
                                                        <Download className="h-4 w-4 mr-2" />
                                                        {t.firmware.downloadInstall}
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        className="border-primary text-primary hover:bg-primary/10 min-w-[200px] bg-transparent"
                                                        onClick={() => window.open(downloadUrls.update, "_blank")}
                                                    >
                                                        <Download className="h-4 w-4 mr-2" />
                                                        {t.firmware.downloadUpdate}
                                                    </Button>
                                                </>
                                            ) : (
                                                <Button
                                                    className="bg-primary hover:bg-primary/90 text-white min-w-[200px]"
                                                    onClick={() => window.open(downloadUrls.stock, "_blank")}
                                                >
                                                    <Download className="h-4 w-4 mr-2" />
                                                    {t.firmware.downloadStock}
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Toolkit Software Download Section */}
                <div className="mb-12">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-foreground mb-2">{t.toolkit.title}</h2>
                        <p className="text-muted-foreground">{t.toolkit.subtitle}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {getToolkitDownloads().map((tool, index) => (
                            <Card
                                key={index}
                                className="relative overflow-hidden border-border bg-gradient-to-br via-card to-card group hover:shadow-lg transition-all duration-300"
                                style={{
                                    backgroundImage: `linear-gradient(to bottom right, ${tool.color}20, transparent)`,
                                    boxShadow: `0 0 0 0 ${tool.color}20`,
                                }}
                            >
                                <div
                                    className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                                    style={{ backgroundImage: `linear-gradient(to bottom right, ${tool.color}10, transparent)` }}
                                />
                                <CardContent className="p-6 relative z-10">
                                    <div className="flex flex-col items-center text-center space-y-4">
                                        <div
                                            className="h-20 w-20 rounded-2xl flex items-center justify-center shadow-lg"
                                            style={{ background: `linear-gradient(to bottom right, ${tool.color}, ${tool.color}cc)` }}
                                        >
                                            <Download className="h-10 w-10 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-foreground mb-1">{tool.name}</h3>
                                            <p className="text-sm text-muted-foreground">{tool.platform}</p>
                                        </div>
                                        <Button
                                            className="w-full text-white"
                                            style={{ backgroundColor: tool.color }}
                                            onClick={() => window.open(tool.link, "_blank")}
                                        >
                                            <Download className="h-4 w-4 mr-2" />
                                            {t.toolkit.download}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
