import tharakam from "/transparent/title.png"

const ControlPanel = ({ showOverlay, toggleOrbit, isOrbitVisible, toggleLabel, isLabelVisible, resetView, simulationSpeed, setSimulationSpeed }) => {

    return (
        <div className="text-white fixed w-screen max-h-[30vh] text-[0.6em] md:text-[1em] md:max-h-screen md:w-auto bottom-0 md:top-0 left-0 
                          flex flex-col gap-3 md:gap-5 items-center bg-[#0005] border-t-2 md:border-r-2 md:border-t-0 p-5 md:p-10">
            <div className="hidden md:flex my-10">
                <img src={tharakam} alt="tharakam logo" className="w-60" />
                <p className="opacity-75 font-mono">2026</p>
            </div>

            {/* <span className="h-30"></span> */}
            <div className="flex md:flex-col flex-wrap items-center justify-center md:gap-5">
                <span className="button button-sm w-30 md:w-40" onClick={showOverlay}>Home</span>
                <span className="button button-sm w-30 md:w-40" onClick={resetView}>View Reset</span>
                <div className="flex flex-col">
                    <div className="w-30 md:w-50 flex items-center justify-evenly" onClick={toggleLabel}>
                        <label className={`${isLabelVisible && 'active'} indicator`}></label>
                        <span className={`button button-indicator button-sm w-30`}>
                            Label
                        </span>
                    </div>
                    <div className="w-30 md:w-50 flex items-center justify-evenly" onClick={toggleOrbit}>
                        <label className={`${isOrbitVisible && 'active'} indicator`}></label>
                        <span className={`button button-indicator button-sm w-30`}>
                            Orbits
                        </span>
                    </div>
                </div>

                <div className="flex flex-col gap-1 border p-3 w-40 text-sm">
                    <div>
                        Sim {
                            simulationSpeed <= 0
                            ? "Paused"
                            : simulationSpeed >= 10
                                ? "Speed: MAX"
                                : `Speed: ${simulationSpeed.toFixed(1)}x*`
                        } 
                    </div>
                    <input
                        type="range"
                        className="range pr-6 accent-white"
                        min="0"
                        max="10"
                        step="0.1"
                        value={simulationSpeed}
                        aria-label="Simulation speed"
                        onChange={(event) => setSimulationSpeed(Number(event.target.value))}
                    />
                </div>
            </div>
            <span className="font-mono opacity-75 md:hidden ">Drag to move around the canvas using your fingers to pan. Use two fingers to zoom or move.</span>
            <span className="hidden font-mono opacity-75 md:flex max-w-60 text-center">Drag the screen using LM to pan. <br /> Use Ctrl + LM to move.<br />  Use Scroll Wheel or two fingers to zoom.</span>
            <span className="opacity-50 text-xs">
                { (simulationSpeed == 0) ? "Thy planet shall never revolve" : `*${(60  / simulationSpeed).toFixed(0)} sec = 1 earth orbit`}
            </span>
        </div>
    )
}

export default ControlPanel