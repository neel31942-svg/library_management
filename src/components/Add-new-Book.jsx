const AddNewBook = () => {
    return (
        <>
            <h1><b>ADD NEW BOOKS</b></h1>
            <div className="row">
                <div className="col-12 p-3">
                    <div className="card p-3">
                        <form class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label">Add New Book</label>
                                <input type="email" class="form-control" placeholder="ADD NEW BOOK" />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">SELECT</label>
                                <select name="category" className="form-select">
                                    <option value="" selected disabled>--SELECT--</option>
                                    <option value="self-development">--Rich Dad Poor Dad--</option>
                                    <option value="self-development">Atomic Habbit--</option>
                                    <option value="History">--Shreemad Bhagwat Geeta--</option>
                                </select>
                            </div>
                            <div class="col-12">
                                <label for="inputAddress" class="form-label">DESCRIPTION</label>
                                <textarea className="form-control" rows={5} id=""></textarea>
                            </div>
                            <div class="col-12">
                                <label class="form-label">AUTHOR</label>
                                <input type="text" class="form-control" id="inputAddress2" placeholder="Book Author Name" />
                            </div>
                            <div class="col-md-6">
                                <label for="inputCity" class="form-label"> Total Copies</label>
                                <input type="text" class="form-control" placeholder="Enter Total Number Of Books" />
                            </div>
                            <div class="col-md-4">
                                <label for="inputState" class="form-label">STATUS</label>
                                <select name="" className="form-select">
                                    <option value="" disabled>--SELECT--</option>
                                    <option value="">--Availabal--</option>
                                    <option value="">--Out of Stock--</option>
                                    <option value="">--Coming Soon--</option>

                                </select>
                            </div>
                            <div class="col-md-2">
                                <label for="inputZip" class="form-label">Zip</label>
                                <input type="text" class="form-control" id="inputZip" />
                            </div>
                            <div class="col-12">
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="gridCheck" />
                                    <label class="form-check-label" for="gridCheck">
                                        Check me out
                                    </label>
                                </div>
                            </div>
                            <div class="col-12">
                                <button type="submit" className="btn btn-success">Submit Your Book</button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>

        </>
    )
}
export default AddNewBook;
