function Reports(){
    return(
        <div className="p-5">
            <div className="grid grid-cols-3 gap-4">

                <div className="bg-green-200 p-5 rounded">
                    Daily Report
                </div>
                <div className="bg-blue-200 p-5 rounded">
                    Weekly Report
                </div>
                <div className="bg-yellow-200 p-5 rounded">
                    Monthly Report
                </div>

            </div>
        </div>
    )
}
export default Reports;