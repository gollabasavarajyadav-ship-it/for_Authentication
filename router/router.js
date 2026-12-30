import express from "express";
import BankDetailsController from '../controllers/bankDetailsController.js';
 
const router = express.Router();
router.get('/get-bank-details-by-id', BankDetailsController.getBankDetailsById);
router.post('/create-bank-details', BankDetailsController.createBankDetails);
router.post('/update-bank-details', BankDetailsController.updateBankDetails);
 
export default router;