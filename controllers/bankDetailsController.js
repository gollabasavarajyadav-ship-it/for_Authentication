import BankDetailsModel from "../models/BankDetailsModel.js";
import { toCamelCase, toSnakeCase } from "../utils/caseConverter.js";
 
const BankDetailsController = {
    createBankDetails: async (req, res) => {
        try {
            const data = req.body;
            const requiredFields = ["bankName", "accountNumber", "ifscCode", "bpId"]; // Add any other required fields here
            const manadatoryFields = await DataValidation.validateMandatoryFields(data, requiredFields);
            if (!manadatoryFields.success) {
                return res.status(400).json({ success: false, message: manadatoryFields.message, details: null });
            }
            const SnakeCaseData = toSnakeCase(data);
 
            const existingBankDetails = await BankDetailsModel.getByAccountNumber(SnakeCaseData.account_number);
 
            if (existingBankDetails) {
                return res.status(400).json({ success: false, message: "Bank Details with this account number already exists", details: existingBankDetails });
            }
            const existingBusinessPartner = await BusinessPartnerModel.getById(SnakeCaseData.bp_id);
            if (!existingBusinessPartner) {
                return res.status(400).json({ success: false, message: "Business Partner with this ID does not exist", details: null });
            }
 
            const newBankDetails = await BankDetailsModel.createBPBankDetails(SnakeCaseData);
            const camelCaseResponse = toCamelCase(newBankDetails);
            res.status(201).json({ success: true, message: "Bank Details created successfully", details: camelCaseResponse });
        }
        catch (error) {
            console.error("Error creating Bank Details:", error);
            res.status(500).json({ success: false, message: "Failed to create Bank Details", error: error.message });
        }
    },
    getBankDetailsById: async (req, res) => {
        try {
            const { id } = req.query;
            const bankDetails = await BankDetailsModel.getById(id);
            if (!bankDetails) {
                return res.status(404).json({ success: false, message: "Bank Details not found", details: null });
            }
            const camelCaseResponse = toCamelCase(bankDetails);
            res.status(200).json({ success: true, message: "Bank Details retrieved successfully", details: camelCaseResponse });
        } catch (error) {
            console.error("Error fetching Bank Details:", error);
            res.status(500).json({ success: false, message: "Failed to fetch Bank Details", error: error.message });
        }
    },
    updateBankDetails: async (req, res) => {
        try {
            const { id } = req.query;
            const updates = req.body;
            const SnakeCaseUpdates = toSnakeCase(updates);
            const updatedBankDetails = await BankDetailsModel.update(id, SnakeCaseUpdates);
            const camelCaseResponse = toCamelCase(updatedBankDetails);
            res.status(200).json({ success: true, message: "Bank Details updated successfully", details: camelCaseResponse });
        } catch (error) {
            console.error("Error updating Bank Details:", error);
            res.status(500).json({ success: false, message: "Failed to update Bank Details", error: error.message });
        }
    }
};
export default BankDetailsController;