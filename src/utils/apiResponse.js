export class ApiResponse {
	constructor({
		success = true,
		message = "",
		data = null,
		errors = null,
	} = {}) {
		this.success = success;
		this.message = message;
		if (data !== null) this.data = data;
		if (errors !== null) this.errors = errors;
	}
}
